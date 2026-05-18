from flask import Blueprint, jsonify, request
from database import get_db

rooms_bp = Blueprint('rooms', __name__)


@rooms_bp.route('/', methods=['GET'])
def get_rooms():
    # TODO: query rooms table from SQLite and return as JSON list
    return jsonify([])


@rooms_bp.route('/', methods=['POST'])
def create_room():
    # TODO: insert new room into SQLite using request.get_json()
    return jsonify({}), 201


@rooms_bp.route('/<int:room_id>', methods=['DELETE'])
def delete_room(room_id):
    # TODO: delete room by id from SQLite
    return jsonify({'message': 'not implemented'})
