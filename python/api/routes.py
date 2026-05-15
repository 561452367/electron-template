from flask import Blueprint, jsonify, request

from db.database import create_schedule, list_schedules
from scheduler.engine import run_scheduler

api = Blueprint("api", __name__)


@api.get("/health")
def health():
    """Required bridge endpoint — Electron calls this to verify Flask is up."""
    return jsonify({"status": "ok", "service": "scheduler-api"})


@api.get("/api/schedules")
def schedules_list():
    return jsonify({"schedules": list_schedules()})


@api.post("/api/schedules")
def schedules_create():
    body = request.get_json(silent=True) or {}
    name = (body.get("name") or "").strip()
    if not name:
        return jsonify({"error": "name is required"}), 400
    return jsonify({"schedule": create_schedule(name)}), 201


@api.post("/api/scheduler/run")
def scheduler_run():
    body = request.get_json(silent=True) or {}
    return jsonify(run_scheduler(body))


def register_routes(app):
    app.register_blueprint(api)
