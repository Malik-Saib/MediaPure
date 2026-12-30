"""Keep image decoding inside the memory this server actually has.

A decoded picture is far larger than its file: a 48-megapixel phone photo is a few MB on
disk and about 200 MB in memory. When the container runs out, the host kills the whole
process and every visitor's upload fails with it. So each image reserves what its decode
needs, waits when others hold the memory, and is refused if it could never fit.
"""
from __future__ import annotations

import ctypes
import io
import threading
from contextlib import contextmanager
from pathlib import Path

from PIL import Image

from .errors import UnsupportedImage

RESERVED_BYTES = 240 * 1024 * 1024  # the application itself, uploads in flight, video jobs
EXIFTOOL_BYTES = 64 * 1024 * 1024  # it runs after decoding, never at the same time for one image
MIN_BUDGET_BYTES = 128 * 1024 * 1024
CGROUP_LIMITS = ("/sys/fs/cgroup/memory.max", "/sys/fs/cgroup/memory/memory.limit_in_bytes")


def _budget() -> int | None:
    """Bytes available for decoding, or None where no container limit is set."""
    for name in CGROUP_LIMITS:
        try:
            limit = int(Path(name).read_text().strip())
        except (OSError, ValueError):  # not Linux, or "max"
            continue
        if limit < 1 << 40:  # cgroup v1 reports a huge number for "unlimited"
            return max(limit - RESERVED_BYTES, MIN_BUDGET_BYTES)
    return None


BUDGET = _budget()
_free = BUDGET
_changed = threading.Condition()


def decode_cost(data: bytes) -> int:
    """Approximate peak bytes needed to clean this image, from its header alone."""
    try:
        with Image.open(io.BytesIO(data)) as im:
            per_pixel = 4  # Pillow stores RGB and RGBA alike in 4 bytes
            if im.format == "WEBP" or im.info.get("progressive"):
                per_pixel = 10  # these decoders hold a second full-size copy
            if getattr(im, "is_animated", False) and im.format != "MPO":
                per_pixel = max(per_pixel, 12)  # canvas, previous frame, current frame
            pixels = im.width * im.height * per_pixel
            return max(pixels, EXIFTOOL_BYTES) + 2 * len(data)  # plus the original and cleaned files
    except Exception:  # noqa: BLE001 - a broken file gets its proper message from the decoder
        return 0


def _return_freed_memory() -> None:
    """glibc keeps freed blocks for reuse, per thread, which the container still counts."""
    try:
        ctypes.CDLL("libc.so.6").malloc_trim(0)
    except (OSError, AttributeError):  # not glibc
        pass


@contextmanager
def reserve(data: bytes):
    global _free
    cost = decode_cost(data) if BUDGET is not None else 0
    if not cost:
        yield
        return
    if cost > BUDGET:
        raise UnsupportedImage("This image has too many pixels for this server to process safely. "
                               "Resize it and try again.")
    with _changed:
        _changed.wait_for(lambda: _free >= cost)
        _free -= cost
    try:
        yield
    finally:
        _return_freed_memory()
        with _changed:
            _free += cost
            _changed.notify_all()
