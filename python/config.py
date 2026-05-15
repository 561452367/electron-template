import os
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent
DATA_DIR = ROOT_DIR / "data"
DB_PATH = DATA_DIR / "scheduler.db"

HOST = os.environ.get("PYTHON_API_HOST", "127.0.0.1")
PORT = int(os.environ.get("PYTHON_API_PORT", "8765"))
