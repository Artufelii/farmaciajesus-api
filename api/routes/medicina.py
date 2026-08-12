import cloudinary
import cloudinary.uploader

from bson import ObjectId
from bson.errors import InvalidId
from flask import Blueprint, request, jsonify
from flask_cors import cross_origin
from decouple import config

from ..db import get_db
from ..auth import require_admin

cloudinary.config(
    cloud_name=config('CLOUD_NAME'),
    api_key=config('API_KEY'),
    api_secret=config('API_SECRET'),
)

bp = Blueprint('medicina', __name__)

REQUIRED_FIELDS = [
    'codigo', 'name', 'precio', 'marca', 'substancia',
    'categoria', 'presentacion', 'tipo',
]


def _payload():
    data = request.get_json(silent=True)
    if isinstance(data, dict):
        return data
    return request.form.to_dict()


def _validate(data):
    missing = [f for f in REQUIRED_FIELDS if not data.get(f)]
    if missing:
        return 'Campos requeridos faltantes: ' + ', '.join(missing)
    return None


def _serialize(doc):
    return {
        '_id': str(doc['_id']),
        'image': doc.get('image', ''),
        'codigo': doc.get('codigo', ''),
        'name': doc.get('name', ''),
        'precio': doc.get('precio', ''),
        'marca': doc.get('marca', ''),
        'substancia': doc.get('substancia', ''),
        'categoria': doc.get('categoria', ''),
        'presentacion': doc.get('presentacion', ''),
        'tipo': doc.get('tipo', ''),
    }


@bp.route('/api/medicinas', methods=['GET'])
@cross_origin()
def listar_medicinas():
    db, cliente, clases, marcas = get_db()
    return jsonify([_serialize(doc) for doc in db.find()])


@bp.route('/api/medicinas', methods=['POST'])
@cross_origin()
@require_admin
def crear_medicina():
    db, cliente, clases, marcas = get_db()
    data = _payload()

    error = _validate(data)
    if error:
        return jsonify({'error': error}), 400

    if 'file' not in request.files:
        return jsonify({'error': 'El archivo de imagen (file) es requerido'}), 400

    img = request.files['file']
    if not img.filename:
        return jsonify({'error': 'El archivo de imagen no tiene nombre'}), 400

    upload_result = cloudinary.uploader.upload(img)

    if marcas.find_one({'marca': data['marca']}) is None:
        marcas.insert_one({'marca': data['marca']})

    if clases.find_one({'clase': data['categoria']}) is None:
        clases.insert_one({'clase': data['categoria']})

    db.insert_one({
        'image': upload_result['secure_url'],
        'codigo': data['codigo'],
        'name': data['name'],
        'precio': data['precio'],
        'marca': data['marca'],
        'substancia': data['substancia'],
        'categoria': data['categoria'],
        'presentacion': data['presentacion'],
        'tipo': data['tipo'],
    })
    return jsonify({'message': 'Medicamento Registrado'}), 201


@bp.route('/api/medicinas/<id>', methods=['GET'])
@cross_origin()
def obtener_medicina(id):
    db, cliente, clases, marcas = get_db()

    try:
        obj_id = ObjectId(id)
    except (InvalidId, TypeError):
        return jsonify({'error': 'Id de medicamento inválido'}), 400

    doc = db.find_one({'_id': obj_id})
    if doc is None:
        return jsonify({'error': 'Medicamento no encontrado'}), 404

    return jsonify(_serialize(doc))


@bp.route('/api/medicinas/<id>', methods=['PUT', 'DELETE'])
@cross_origin()
@require_admin
def gestionar_medicina(id):
    db, cliente, clases, marcas = get_db()

    try:
        obj_id = ObjectId(id)
    except (InvalidId, TypeError):
        return jsonify({'error': 'Id de medicamento inválido'}), 400

    if request.method == 'DELETE':
        result = db.find_one_and_delete({'_id': obj_id})
        if result is None:
            return jsonify({'error': 'Medicamento no encontrado'}), 404
        return jsonify({'message': 'Medicamento eliminado'})

    data = _payload()

    error = _validate(data)
    if error:
        return jsonify({'error': error}), 400

    update = {
        'codigo': data['codigo'],
        'name': data['name'],
        'precio': data['precio'],
        'marca': data['marca'],
        'substancia': data['substancia'],
        'categoria': data['categoria'],
        'presentacion': data['presentacion'],
        'tipo': data['tipo'],
    }

    img = request.files.get('file')
    if img and img.filename:
        upload_result = cloudinary.uploader.upload(img)
        update['image'] = upload_result['secure_url']

    db.update_one({'_id': obj_id}, {'$set': update})
    return jsonify({'message': 'Medicamento actualizado'})
