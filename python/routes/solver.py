from flask import Blueprint, jsonify
from database import get_db

solver_bp = Blueprint('solver', __name__)


@solver_bp.route('/run', methods=['POST'])
def run_solver():
    # TODO: load subjects, rooms, instructors, sections, timeslots from SQLite
    # TODO: pass data to solver (cpsat_solver or ortools_solver)
    # TODO: save returned assignments back into the schedules table
    return jsonify({'status': 'error', 'message': 'Solver not yet implemented.', 'assignments': []})


@solver_bp.route('/status', methods=['GET'])
def solver_status():
    # TODO: return current solver run status (idle / running / done)
    return jsonify({'status': 'idle', 'message': 'Solver is ready'})
