from flask import Blueprint, request, jsonify
from flask_cors import cross_origin
from bson import ObjectId

from ..db import get_db
from ..auth import require_admin

bp = Blueprint('clases', __name__)


@bp.route('/api/clases', methods=['GET'])
@cross_origin()
def listar_clases():
    db, clientes, clases, marcas = get_db()

    classes = []
    for doc in clases.find():
        classes.append({
            '_id': str(doc['_id']),
            'clase': doc.get('clase', ''),
        })

    return jsonify(classes)


@bp.route('/api/clases', methods=['POST'])
@cross_origin()
@require_admin
def crear_clase():
    db, clientes, clases, marcas = get_db()
    data = request.get_json(silent=True) or {}
    clase = (data.get('clase') or '').strip()
    if not clase:
        return jsonify({'error': 'El campo clase es requerido'}), 400

    clases.insert_one({'clase': clase})
    return jsonify({'message': 'Nueva clase creada'}), 201


@bp.route('/api/marcas', methods=['GET'])
@cross_origin()
def listar_marcas():
    db, clientes, clases, marcas = get_db()

    brands = []
    for doc in marcas.find():
        brands.append({
            '_id': str(doc['_id']),
            'marca': doc.get('marca', ''),
        })

    return jsonify(brands)


@bp.route('/api/marcas', methods=['POST'])
@cross_origin()
@require_admin
def crear_marca():
    db, clientes, clases, marcas = get_db()
    data = request.get_json(silent=True) or {}
    marca = (data.get('marca') or '').strip()
    if not marca:
        return jsonify({'error': 'El campo marca es requerido'}), 400

    marcas.insert_one({'marca': marca})
    return jsonify({'message': 'Nueva marca creada'}), 201
