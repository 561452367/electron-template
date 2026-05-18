from flask import Blueprint, jsonify
from database import get_db

schedules_bp = Blueprint('schedules', __name__)


@schedules_bp.route('/', methods=['GET'])
def get_schedules():
    # TODO: query schedules table joined with subjects, rooms, instructors, sections, timeslots
    return jsonify([])


@schedules_bp.route('/', methods=['DELETE'])
def clear_schedules():
    # TODO: delete all rows from schedules table in SQLite
    return jsonify({'message': 'not implemented'})
