from flask import g
from flask_pymongo import PyMongo, ObjectId
from pymongo.message import query
from . import create_app

def get_db():
    app = create_app()

    URI ='mongodb://Artufelii:***REMOVED***@cluster0-shard-00-00.zbpkx.mongodb.net:27017,cluster0-shard-00-01.zbpkx.mongodb.net:27017,cluster0-shard-00-02.zbpkx.mongodb.net:27017/farmaciajesus_db?ssl=true&replicaSet=atlas-cgk7yz-shard-0&authSource=admin&retryWrites=true&w=majority'

    app.config['MONGO_URI']=URI
    mongo = PyMongo(app)

    g.db = mongo.db.medicinas
    g.cliente = mongo.db.cliente
    g.clases = mongo.db.clases
    g.marcas = mongo.db.marcas

    return g.db, g.cliente, g.clases, g.marcas
