"""Behaviour that only shows up in production: ExifTool present, database gone, restarts."""
import json
import os
import subprocess
import time

from fastapi.testclient import TestClient

from app import main, storage
from app.video import probe
from tests import fixtures


def _exiftool(monkeypatch, tags):
    monkeypatch.setattr("shutil.which", lambda name: name)
    monkeypatch.setattr(probe.subprocess, "run", lambda *a, **k: subprocess.CompletedProcess(
        a, 0, stdout=json.dumps([tags]).encode()))
    report = probe.VideoReport(container="mp4")
    probe.exiftool_fields(None, report)
    return {f.name for f in report.fields}


def test_container_structure_is_not_reported_as_metadata(monkeypatch):
    assert _exiftool(monkeypatch, {
        "QuickTime:CreateDate": "0000:00:00 00:00:00", "Track1:TrackID": 1, "Track2:MaxBitrate": 70342,
        "RIFF:StreamCount": 2, "Matroska:DocType": "webm"}) == set()


def test_real_metadata_is_still_reported(monkeypatch):
    assert _exiftool(monkeypatch, {
        "QuickTime:CreateDate": "2026:03:14 09:26:53", "Keys:GPSCoordinates": "33.5 73.0",
        "XMP-exif:Quality": "Fine"}) == {"CreateDate", "GPSCoordinates", "Quality"}


def test_cleaning_survives_a_dead_database(monkeypatch):
    async def down():
        raise OSError("connection refused")

    monkeypatch.setattr(main, "init_db", down)
    with TestClient(main.app) as client:
        r = client.post("/api/v1/clean", content=fixtures.png(), headers={"Content-Type": "image/png"})
        assert r.status_code == 200 and r.json()["pixels_identical"]


def test_restart_removes_staged_originals():
    incoming = storage.ensure_incoming()
    (incoming / "x.upload").write_bytes(b"original")
    (incoming / "clean-x").mkdir()
    (incoming / "clean-x" / "remux.mp4").write_bytes(b"copy")
    with TestClient(main.app):
        assert list(incoming.iterdir()) == []


def test_janitor_wakes_when_a_file_expires():
    token = storage.save(b"cleaned", "a-clean.png")
    path = storage.ensure_dir() / f"{token}.bin"
    soon = time.time() - storage.settings.file_ttl_seconds + 5
    os.utime(path, (soon, soon))
    assert storage.seconds_to_next_expiry() < 6
    storage.delete(token)


def test_exiftool_is_memory_limited_and_its_failure_is_harmless(monkeypatch):
    from app import engine

    commands = []

    def out_of_memory(cmd, **_):
        commands.append(cmd)
        return subprocess.CompletedProcess(cmd, 1, stdout=b"", stderr=b"Out of memory!")

    monkeypatch.setattr(engine.shutil, "which", lambda name: f"/usr/bin/{name}")
    monkeypatch.setattr(engine.subprocess, "run", out_of_memory)
    result = engine.clean_image(fixtures.jpeg(), max_pixels=10**8, use_exiftool=True)
    assert commands[0][:2] == ["/usr/bin/prlimit", f"--as={engine.EXIFTOOL_MEMORY_BYTES}"]
    assert result["before"]["field_count"] > 5 and result["after"]["field_count"] == 0


def test_track_length_rounding_is_not_a_frame_rate_change():
    from app.video.clean import _same_frame_rate

    trimmed = {"fps": 25.0, "frames": 650}
    assert _same_frame_rate(trimmed, {"fps": 25.0223, "frames": 650})      # FFmpeg 7.1, 0.02 s shorter
    assert not _same_frame_rate(trimmed, {"fps": 25.0223, "frames": 649})  # a frame went missing
    assert not _same_frame_rate(trimmed, {"fps": 30.0, "frames": 650})     # plays at another speed
