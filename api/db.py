from flask import g
from flask_pymongo import PyMongo

mongo = PyMongo()

def get_db():
    if 'db' not in g:
        g.db = mongo.db.medicinas
        g.cliente = mongo.db.cliente
        g.clases = mongo.db.clases
        g.marcas = mongo.db.marcas
    return g.db, g.cliente, g.clases, g.marcas
