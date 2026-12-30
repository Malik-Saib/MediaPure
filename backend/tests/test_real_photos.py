"""Photos as phones and AI tools really write them, on a server with little memory."""
import io
import threading
import time

import pytest
from PIL import Image, PngImagePlugin

from app.engine import UnsupportedImage, clean_image, memory
from tests import fixtures


def _encode(im, fmt, **kw):
    buf = io.BytesIO()
    im.save(buf, fmt, **kw)
    return buf.getvalue()


def test_multi_picture_jpeg_keeps_the_main_photo():
    main = fixtures._gradient()
    data = _encode(main, "MPO", save_all=True, append_images=[main.transpose(Image.Transpose.ROTATE_180)],
                   exif=fixtures._exif().tobytes())
    result = clean_image(data, max_pixels=10**8)
    before, after = (Image.open(io.BytesIO(d)) for d in (data, result["cleaned"]))
    assert after.format == "JPEG" and before.tobytes() == after.tobytes()
    assert result["after"]["field_count"] == 0


def test_png_with_a_large_compressed_workflow():
    info = PngImagePlugin.PngInfo()
    info.add_text("workflow", "node " * 600_000, zip=True)
    result = clean_image(_encode(fixtures._gradient(), "PNG", pnginfo=info), max_pixels=10**8)
    assert result["before"]["field_count"] == 1 and result["after"]["field_count"] == 0


def test_image_that_cannot_fit_is_refused_before_decoding(monkeypatch):
    monkeypatch.setattr(memory, "BUDGET", 1000)
    with pytest.raises(UnsupportedImage, match="too many pixels"):
        clean_image(fixtures.jpeg(), max_pixels=10**8)


def test_images_wait_for_memory_and_give_it_back(monkeypatch):
    data = fixtures.jpeg()
    cost = memory.decode_cost(data)
    monkeypatch.setattr(memory, "BUDGET", cost)
    monkeypatch.setattr(memory, "_free", cost)
    active, peak = 0, 0

    def work():
        nonlocal active, peak
        with memory.reserve(data):
            active += 1
            peak = max(peak, active)
            time.sleep(0.02)
            active -= 1

    threads = [threading.Thread(target=work) for _ in range(5)]
    [t.start() for t in threads]
    [t.join(5) for t in threads]
    assert peak == 1 and memory._free == cost
