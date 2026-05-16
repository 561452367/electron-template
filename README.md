# Electron + Flask Scheduler

Desktop app that connects a **React UI** to a **Python (Flask) backend** through **Electron (TypeScript)**. Scheduling logic will live in Python later; the bridge and SQLite storage are already wired up.

## Architecture

```
React (src/ui)
    ↓  window.electronAPI
Preload (src/electron/preload.ts)
    ↓  IPC: python:request
Electron main (src/electron)
    ↓  HTTP fetch
Flask API (python/)
    ↓
SQLite + scheduler stub (python/db, python/scheduler)
```

## Project structure

```
electron-template/
├── python/                      # Python backend
│   ├── app.py                   # Flask entry point
│   ├── config.py                # Host, port, DB path
│   ├── api/routes.py            # HTTP routes (Blueprint)
│   ├── db/database.py           # SQLite setup & queries
│   ├── scheduler/engine.py      # CP-SAT demo (extend with real constraints)
│   ├── data/                    # scheduler.db (created at runtime)
│   └── requirements.txt
│
├── src/
│   ├── ui/                      # React frontend
│   │   ├── App.tsx              # UI that calls electronAPI
│   │   └── main.tsx
│   │
│   ├── electron/                # Electron main process
│   │   ├── main.ts              # App window, starts Python
│   │   ├── preload.ts           # Exposes electronAPI to React
│   │   ├── ipc/handlers.ts      # IPC → HTTP bridge
│   │   └── python/
│   │       ├── client.ts        # fetch() calls to Flask
│   │       └── process.ts       # Spawn / connect to Flask
│   │
│   └── shared/
│       └── python-api.ts        # Route paths, types, IPC channel name
│
├── scripts/run-flask.mjs        # Dev helper to start Flask
└── package.json
```

## Flask API

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Check that Flask is running |
| GET | `/api/schedules` | List schedules from SQLite |
| POST | `/api/schedules` | Create a schedule (`{ "name": "..." }`) |
| POST | `/api/scheduler/run` | Run CP-SAT scheduler (JSON body) |

Default URL: `http://127.0.0.1:8765`

## Setup

**Requirements:** Node.js 20+, Python 3.10+, pip

```bash
npm install
npm run python:install
```

## Development

```bash
npm run dev              # React + Flask + Electron (recommended)
npm run dev:flask        # Flask only
npm run dev:electron     # Electron only (spawns Flask if needed)
```

`npm run dev` starts Flask in a separate process. Electron connects to it and does **not** start a second Flask instance.

## Production build

```bash
npm run transpile:electron
npm run build
npm run dist:win    # or dist:mac / dist:linux
```

Packaged builds include the `python/` folder and let Electron start Flask automatically.

## Extending

1. **New API** — Add a route in `python/api/routes.py`, add the path to `PYTHON_ROUTES` in `src/shared/python-api.ts`, and add a method on `electronAPI` in `preload.ts`.
2. **Scheduler** — Extend `python/scheduler/engine.py` (minimal no-overlap CP-SAT demo is included).
3. **Database** — Add tables/queries in `python/db/database.py`.
