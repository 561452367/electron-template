from flask import Blueprint, jsonify, request
from database import get_db

subjects_bp = Blueprint('subjects', __name__)


@subjects_bp.route('/', methods=['GET'])
def get_subjects():
    # TODO: query subjects table from SQLite and return as JSON list
    return jsonify([])


@subjects_bp.route('/', methods=['POST'])
def create_subject():
    # TODO: insert new subject into SQLite using request.get_json()
    return jsonify({}), 201


@subjects_bp.route('/<int:subject_id>', methods=['DELETE'])
def delete_subject(subject_id):
    # TODO: delete subject by id from SQLite
    return jsonify({'message': 'not implemented'})
