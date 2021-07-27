import os
import cloudinary as cloudinary
import cloudinary.uploader

from flask import (Blueprint, request, jsonify)
from flask_cors import cross_origin
from flask_pymongo import ObjectId
from decouple import config
from ..db import get_db

bp = Blueprint('medicina', __name__)


@bp.route('/medicinas', methods=['GET', 'POST'])
@cross_origin()
def medicina():

    cloudinary.config(
        cloud_name=config('CLOUD_NAME'),
        api_key=config('API_KEY'),
        api_secret=config('API_SECRET')
    )

    db, cliente = get_db()

    if request.method == 'POST':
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
            'presentacion': request.form['presentacion']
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
            'presentacion': doc['presentacion']
        })
    return jsonify(medicinas)

@bp.route('/medicinas/<id>', methods=['GET', 'PUT', 'DELETE'])
@cross_origin()
def getMedicina(id):
    db, cliente = get_db()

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
            'presentacion': request.form['presentacion']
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
        'presentacion': response['presentacion']
    })

@bp.route('/medicina/<int:page>', methods=['GET'])
@cross_origin()
def paginacion(page):
    db, cliente = get_db()
    perPage = 2
    pagina = page or 1
    skip = perPage * pagina - perPage

    response = db.find().skip(skip).limit(perPage)

    medicinas = []
    for doc in response:
        medicinas.append({
            '_id': str(ObjectId(doc['_id'])),
            'image': doc['image'],
            'codigo': doc['codigo'],
            'name': doc['name'],
            'precio': doc['precio'],
            'marca': doc['marca'],
            'substancia': doc['substancia'],
            'categoria': doc['categoria'],
            'presentacion': doc['presentacion']
        })

    return jsonify(medicinas)
