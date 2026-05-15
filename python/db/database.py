import sqlite3
from datetime import datetime, timezone
from typing import Any

from config import DATA_DIR, DB_PATH


def get_connection() -> sqlite3.Connection:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    with get_connection() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS schedules (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'pending',
                created_at TEXT NOT NULL
            )
            """
        )
        conn.commit()


def list_schedules() -> list[dict[str, Any]]:
    with get_connection() as conn:
        rows = conn.execute(
            "SELECT id, name, status, created_at FROM schedules ORDER BY id DESC"
        ).fetchall()
    return [dict(row) for row in rows]


def create_schedule(name: str) -> dict[str, Any]:
    created_at = datetime.now(timezone.utc).isoformat()
    with get_connection() as conn:
        cursor = conn.execute(
            "INSERT INTO schedules (name, status, created_at) VALUES (?, ?, ?)",
            (name, "pending", created_at),
        )
        conn.commit()
        schedule_id = cursor.lastrowid
        row = conn.execute(
            "SELECT id, name, status, created_at FROM schedules WHERE id = ?",
            (schedule_id,),
        ).fetchone()
    return dict(row)
