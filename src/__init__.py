import os
import cloudinary as cloudinary
import cloudinary.uploader

from flask import (Flask, request, jsonify)
from flask_pymongo import PyMongo, ObjectId
from flask_cors import CORS
from pymongo.message import query

def create_app():
    app = Flask(__name__)

    CORS(app)

    app.config['MONGO_URI']='mongodb+srv://Artufelii:***REMOVED***@cluster0.zbpkx.mongodb.net/farmaciajesus_db?retryWrites=true&w=majority'
    mongo = PyMongo(app)

    db = mongo.db.medicinas

    cloudinary.config(
        cloud_name=os.environ.get('CLOUD_NAME'),
        api_key=os.environ.get('API_KEY'),
        api_secret=os.environ.get('API_SECRET')
    )


    @app.route('/medicinas', methods=['GET', 'POST'])
    def medicina():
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

    @app.route('/medicinas/<id>', methods=['GET', 'PUT', 'DELETE'])
    def getMedicina(id):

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

    @app.route('/medicina/<int:page>', methods=['GET'])
    def paginacion(page):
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

    return app
