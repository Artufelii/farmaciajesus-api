import cloudinary
import cloudinary.uploader

from flask import Blueprint, request, jsonify
from flask_cors import cross_origin
from bson import ObjectId
from bson.errors import InvalidId
from decouple import config

from ..db import get_db
from ..auth import require_admin

cloudinary.config(
    cloud_name=config('CLOUD_NAME'),
    api_key=config('API_KEY'),
    api_secret=config('API_SECRET'),
)

bp = Blueprint('cliente', __name__)


@bp.route('/api/cliente', methods=['GET'])
@cross_origin()
@require_admin
def listar_cotizaciones():
    db, cliente, clases, marcas = get_db()

    response = []
    for doc in cliente.find().sort('_id', -1):
        response.append({
            '_id': str(doc['_id']),
            'image0': doc.get('image0', ''),
            'image1': doc.get('image1', ''),
            'name': doc.get('name', ''),
            'mail': doc.get('mail', ''),
            'phone': doc.get('phone', ''),
            'message': doc.get('message', ''),
        })

    return jsonify(response)


@bp.route('/api/cliente', methods=['POST'])
@cross_origin()
def crear_cotizacion():
    db, cliente, clases, marcas = get_db()

    data = request.form
    name = data.get('name', '').strip()
    mail = data.get('mail', '').strip()
    phone = data.get('phone', '').strip()
    message = data.get('message', '').strip()

    if not name or not mail or not phone or not message:
        return jsonify({'error': 'Los campos name, mail, phone y message son requeridos'}), 400

    images = []
    for file in list(request.files.values())[:2]:
        if file.filename:
            result = cloudinary.uploader.upload(file)
            images.append(result['secure_url'])
    while len(images) < 2:
        images.append('')

    cliente.insert_one({
        'image0': images[0],
        'image1': images[1],
        'name': name,
        'mail': mail,
        'phone': phone,
        'message': message,
    })
    return jsonify({'message': 'Gracias por su mensaje'}), 201


@bp.route('/api/cliente/<id>', methods=['DELETE'])
@cross_origin()
@require_admin
def eliminar_cotizacion(id):
    db, cliente, clases, marcas = get_db()

    try:
        obj_id = ObjectId(id)
    except (InvalidId, TypeError):
        return jsonify({'error': 'Id de mensaje inválido'}), 400

    result = cliente.find_one_and_delete({'_id': obj_id})
    if result is None:
        return jsonify({'error': 'Mensaje no encontrado'}), 404

    return jsonify({'message': 'Mensaje eliminado'})
