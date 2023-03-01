import os
import cloudinary as cloudinary
import cloudinary.uploader

from flask import (Blueprint, request, jsonify)
from flask_cors import cross_origin
from flask_pymongo import ObjectId
from decouple import config
from ..db import get_db

bp = Blueprint('cliente', __name__)

@bp.route('/api/cliente', methods=['GET', 'POST'])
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
            if len(request.files) == 1:
                file0 = request.files['file0']
                upload_result_file0 = cloudinary.uploader.upload(file0)
                cliente.insert({
                    'image0': upload_result_file0['secure_url'],
                    'image1': '',
                    'name': request.form['name'],
                    'mail': request.form['mail'],
                    'phone':request.form['phone'],
                    'message': request.form['message'],
                })

            if len(request.files) == 2:
                file0 = request.files['file0']
                file1 = request.files['file1']
                upload_result_file0 = cloudinary.uploader.upload(file0)
                upload_result_file1 = cloudinary.uploader.upload(file1)
                cliente.insert({
                    'image0': upload_result_file0['secure_url'],
                    'image1': upload_result_file1['secure_url'],
                    'name': request.form['name'],
                    'mail': request.form['mail'],
                    'phone':request.form['phone'],
                    'message': request.form['message'],
                })

            return jsonify({ 'message': 'Gracias por su mensaje' })

        cliente.insert({
            'image0': '',
            'image1': '',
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
            'image0': doc['image0'],
            'image1': doc['image1'],
            'name': doc['name'],
            'mail': doc['mail'],
            'phone':doc['phone'],
            'message': doc['message']
        })

    return jsonify(response)

