from flask import g
from flask_pymongo import PyMongo, ObjectId
from pymongo.message import query
from decouple import config
from . import create_app

def get_db():
    app = create_app()

    URI = config('MONGO_URI')

    app.config['MONGO_URI']=URI
    mongo = PyMongo(app)

    g.db = mongo.db.medicinas
    g.cliente = mongo.db.cliente
    g.clases = mongo.db.clases
    g.marcas = mongo.db.marcas

    return g.db, g.cliente, g.clases, g.marcas
