from flask import Blueprint, jsonify, request
from database import get_db

sections_bp = Blueprint('sections', __name__)


@sections_bp.route('/', methods=['GET'])
def get_sections():
    # TODO: query sections table from SQLite and return as JSON list
    return jsonify([])


@sections_bp.route('/', methods=['POST'])
def create_section():
    # TODO: insert new section into SQLite using request.get_json()
    return jsonify({}), 201


@sections_bp.route('/<int:section_id>', methods=['DELETE'])
def delete_section(section_id):
    # TODO: delete section by id from SQLite
    return jsonify({'message': 'not implemented'})
