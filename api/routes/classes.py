from flask import (Blueprint, request, jsonify)
from flask_cors import cross_origin
from flask_pymongo import ObjectId
from decouple import config
from ..db import get_db

bp = Blueprint('clases', __name__)

@bp.route('/api/clases', methods=['GET', 'POST'])
@cross_origin()
def clases():

    db, clientes, clases, marcas = get_db()

    if request.method == 'POST':

        clases.insert({
            'clase': request.json['clase']
        })

        return jsonify({ 'message': 'Nueva clase creada' })

    classes = []
    for doc in clases.find():
        classes.append({
            '_id': str(ObjectId(doc['_id'])),
            'clase': doc['clase']
        })

    return jsonify(classes)

@bp.route('/api/marcas', methods=['GET', 'POST'])
@cross_origin()
def marcas():

    db, clientes, clases, marcas = get_db()

    if request.method == 'POST':

        marcas.insert({
            'marca': request.json['marca']
        })

        return jsonify({ 'message': 'Nueva marca creada' })

    brands = []
    for doc in marcas.find():
        brands.append({
            '_id': str(ObjectId(doc['_id'])),
            'marca': doc['marca']
        })

    return jsonify(brands)
