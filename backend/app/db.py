import logging
import os
from collections.abc import AsyncIterator
from pathlib import Path

from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine
from sqlalchemy.orm import DeclarativeBase

from .config import get_settings


log = logging.getLogger("aimr.db")


class Base(DeclarativeBase):
    pass


_settings = get_settings()


def _ensure_sqlite_parent(url: str) -> None:
    """Create the sqlite file's parent directory before the engine connects.

    SQLite creates the database file but never its parent directories, so a
    DATABASE_URL pointing into a folder that does not exist yet dies at startup
    with "unable to open database file". Postgres URLs are untouched.
    """
    if not url.startswith("sqlite"):
        return
    from sqlalchemy.engine import make_url

    database = make_url(url).database
    if not database or database == ":memory:":
        return
    parent = Path(database).expanduser().parent
    if str(parent):
        os.makedirs(parent, exist_ok=True)


_ensure_sqlite_parent(_settings.database_url)
engine = create_async_engine(_settings.database_url, pool_pre_ping=True,
                             **({} if _settings.database_url.startswith("sqlite") else
                                {"pool_size": 10, "max_overflow": 10,
                                 # an unreachable database must not hold up a cleaned file
                                 "connect_args": {"timeout": 5}}))
SessionLocal = async_sessionmaker(engine, expire_on_commit=False)


async def get_db() -> AsyncIterator[AsyncSession]:
    async with SessionLocal() as session:
        yield session


# Columns added after the first release. `create_all` only creates missing tables, so a
# database from an earlier version needs them added explicitly. Each entry is additive
# and has a default, so older rows stay valid and a rollback keeps working.
ADDED_COLUMNS: dict[str, dict[str, str]] = {
    "processing_jobs": {"media": "VARCHAR(8) DEFAULT 'image'"},
}


def _add_missing_columns(conn) -> None:
    from sqlalchemy import inspect as sa_inspect, text

    inspector = sa_inspect(conn)
    existing_tables = set(inspector.get_table_names())
    for table, columns in ADDED_COLUMNS.items():
        if table not in existing_tables:
            continue  # create_all just built it with every column present
        have = {c["name"] for c in inspector.get_columns(table)}
        for name, ddl in columns.items():
            if name in have:
                continue
            conn.execute(text(f"ALTER TABLE {table} ADD COLUMN {name} {ddl}"))
            log.info("added column %s.%s", table, name)


async def init_db() -> None:
    from . import models  # noqa: F401 - register tables

    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
        await conn.run_sync(_add_missing_columns)
