FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 PIP_NO_CACHE_DIR=1
# ffmpeg powers the video cleaner; exiftool enriches the metadata report for both media.
# ExifTool runs under a memory limit (engine/__init__.py); the build proves that works.
# Neither is imported by Python, so image cleaning still works if a build drops them.
RUN apt-get update \
 && apt-get install -y --no-install-recommends libimage-exiftool-perl ffmpeg \
 && rm -rf /var/lib/apt/lists/* \
 && prlimit --as=268435456 exiftool -ver \
 && useradd --system --uid 10001 --home /app aimr

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY app ./app

# The sqlite fallback writes ./aimr.db into the working directory and uploads land in
# TEMP_DIR; both locations must be writable by the runtime user, or startup dies with
# "sqlite3.OperationalError: unable to open database file" (the /app tree is root-owned
# because the COPY steps above run as root).
RUN mkdir -p /app/data /tmp/aimr && chown aimr /app /app/data /tmp/aimr

USER aimr
ENV TEMP_DIR=/tmp/aimr
# Give large freed blocks (decoded images) straight back to the system. By default glibc keeps
# them per thread, and two big photos in a row add up past a 512 MB container.
ENV MALLOC_MMAP_THRESHOLD_=131072 MALLOC_TRIM_THRESHOLD_=131072 MALLOC_ARENA_MAX=2
EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD python -c "import os,sys,urllib.request; sys.exit(0 if urllib.request.urlopen('http://127.0.0.1:'+os.getenv('PORT','8000')+'/api/health',timeout=4).status==200 else 1)"

# One process on purpose: the rate limiter, the video job store and the temp-file index
# all live in memory. Parallelism comes from the bounded worker pools (PROCESSING_WORKERS
# for images, VIDEO_WORKERS for video). See DEPLOYMENT.md to scale out.
CMD ["sh", "-c", "exec uvicorn app.main:app --host 0.0.0.0 --port \"${PORT:-8000}\" --proxy-headers --forwarded-allow-ips '*' --no-server-header"]
