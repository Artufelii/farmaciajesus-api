import os
import cloudinary as cloudinary
import cloudinary.uploader

from flask import (Blueprint, request, jsonify)
from flask_cors import cross_origin
from flask_pymongo import ObjectId
from decouple import config
from ..db import get_db

bp = Blueprint('cliente', __name__)

@bp.route('/cliente', methods=['GET', 'POST'])
@cross_origin()
def cotizacion():

    cloudinary.config(
        cloud_name=config('CLOUD_NAME'),
        api_key=config('API_KEY'),
        api_secret=config('API_SECRET')
    )

    db, cliente, clases, marcas = get_db()

    if request.method == 'POST':
        if len(request.files) != 0 :
            img = request.files['files']
            upload_result = cloudinary.uploader.upload(img)
            cliente.insert({
                'image': upload_result['secure_url'],
                'name': request.form['name'],
                'mail': request.form['mail'],
                'phone':request.form['phone'],
                'message': '',
            })

            return jsonify({ 'message': 'Gracias por su mensaje' })

        cliente.insert({
            'image': '',
            'name': request.form['name'],
            'mail': request.form['mail'],
            'phone':request.form['phone'],
            'message': request.form['message']
        })

        return jsonify({ 'message': 'Gracias por su mensaje' })

    response = []
    for doc in cliente.find():
        response.append({
            '_id': str(ObjectId(doc['_id'])),
            'image': doc['image'],
            'name': doc['name'],
            'mail': doc['mail'],
            'phone':doc['phone'],
            'message': doc['message']
        })

    return jsonify(response)

