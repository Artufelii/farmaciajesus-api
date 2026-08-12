import cloudinary
import cloudinary.uploader

from flask import Blueprint, request, jsonify
from flask_cors import cross_origin
from bson import ObjectId
from decouple import config

from ..db import get_db

cloudinary.config(
    cloud_name=config('CLOUD_NAME'),
    api_key=config('API_KEY'),
    api_secret=config('API_SECRET'),
)

bp = Blueprint('cliente', __name__)


@bp.route('/api/cliente', methods=['GET', 'POST'])
@cross_origin()
def cotizacion():
    db, cliente, clases, marcas = get_db()

    if request.method == 'POST':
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

    response = []
    for doc in cliente.find():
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
