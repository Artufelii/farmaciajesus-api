import os
import cloudinary as cloudinary
import cloudinary.uploader

from flask import (Blueprint, request, jsonify)
from flask_cors import cross_origin
from flask_pymongo import ObjectId
from decouple import config
from ..db import get_db

bp = Blueprint('medicina', __name__)


@bp.route('/api/medicinas', methods=['GET', 'POST'])
@cross_origin()
def medicina():

    cloudinary.config(
        cloud_name=config('CLOUD_NAME'),
        api_key=config('API_KEY'),
        api_secret=config('API_SECRET')
    )

    db, cliente, clases, marcas = get_db()

    if request.method == 'POST':
        validate_marca = marcas.find_one({'marca': request.form.get('marca') })
        validate_categoria = clases.find_one({'clase': request.form.get('categoria') })

        if validate_marca is None:
            marcas.insert({
                'marca': request.form.get('marca')
            })

        if validate_categoria is None:
            clases.insert({
                'clase': request.form.get('categoria')
            })

        img = request.files['file']
        upload_result = cloudinary.uploader.upload(img)
        db.insert({
            'image': upload_result['secure_url'],
            'codigo': request.form['codigo'],
            'name': request.form['name'],
            'precio': request.form['precio'],
            'marca': request.form['marca'],
            'substancia': request.form['substancia'],
            'categoria': request.form['categoria'],
            'presentacion': request.form['presentacion'],
            'tipo': request.form['tipo']
        })
        return jsonify({'message': 'Medicamento Registrado'})

    medicinas = []
    for doc in db.find():
        medicinas.append({
            '_id': str(ObjectId(doc['_id'])),
            'image': doc['image'],
            'codigo': doc['codigo'],
            'name': doc['name'],
            'precio': doc['precio'],
            'marca': doc['marca'],
            'substancia': doc['substancia'],
            'categoria': doc['categoria'],
            'presentacion': doc['presentacion'],
            'tipo': doc['tipo']
        })
    return jsonify(medicinas)

@bp.route('/api/medicinas/<id>', methods=['GET', 'PUT', 'DELETE'])
@cross_origin()
def getMedicina(id):
    db, cliente, clases, marcas = get_db()

    if request.method == 'DELETE':
        db.find_one_and_delete({'_id': ObjectId(id)})
        return jsonify({ 'message': 'Medicamento eliminado' })

    if request.method == 'PUT':
        db.update_one({'_id': ObjectId(id)}, {'$set':{
            'codigo': request.form['codigo'],
            'name': request.form['name'],
            'precio': request.form['precio'],
            'marca': request.form['marca'],
            'substancia': request.form['substancia'],
            'categoria': request.form['categoria'],
            'presentacion': request.form['presentacion'],
            'tipo': request.form['tipo']
        }})

        return jsonify({'message': 'Medicamento actualizado'})

    response = db.find_one({'_id': ObjectId(id)})

    return jsonify({
        '_id': str(ObjectId(response['_id'])),
        'image': response['image'],
        'codigo': response['codigo'],
        'name': response['name'],
        'precio': response['precio'],
        'marca': response['marca'],
        'substancia': response['substancia'],
        'categoria': response['categoria'],
        'presentacion': response['presentacion'],
        'tipo': response['tipo']
    })

