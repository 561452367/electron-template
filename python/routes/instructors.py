from flask import Blueprint, jsonify, request
from database import get_db

instructors_bp = Blueprint('instructors', __name__)


@instructors_bp.route('/', methods=['GET'])
def get_instructors():
    # TODO: query instructors table from SQLite and return as JSON list
    return jsonify([])


@instructors_bp.route('/', methods=['POST'])
def create_instructor():
    # TODO: insert new instructor into SQLite using request.get_json()
    return jsonify({}), 201


@instructors_bp.route('/<int:instructor_id>', methods=['DELETE'])
def delete_instructor(instructor_id):
    # TODO: delete instructor by id from SQLite
    return jsonify({'message': 'not implemented'})
