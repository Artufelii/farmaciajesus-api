import os

from flask import Flask, send_from_directory, abort
from flask_cors import CORS
from dotenv import load_dotenv

from .db import mongo

load_dotenv()


def create_app():
    app = Flask(__name__)

    app.config['MONGO_URI'] = os.environ.get('MONGO_URI', '')
    if not app.config['MONGO_URI']:
        raise RuntimeError('Falta MONGO_URI en el archivo .env o las variables de entorno')

    app.config['ADMIN_PASSWORD'] = os.environ.get('ADMIN_PASSWORD', '')
    app.config['ADMIN_TOKEN'] = os.environ.get('ADMIN_TOKEN', '')
    if not app.config['ADMIN_PASSWORD'] or not app.config['ADMIN_TOKEN']:
        raise RuntimeError('Faltan ADMIN_PASSWORD y ADMIN_TOKEN en el archivo .env o las variables de entorno')

    mongo.init_app(app)
    CORS(app)

    from .routes import medicina
    from .routes import client
    from .routes import classes
    from . import auth

    app.register_blueprint(medicina.bp)
    app.register_blueprint(client.bp)
    app.register_blueprint(classes.bp)
    app.register_blueprint(auth.bp)

    index_path = os.path.join(app.static_folder, 'index.html')

    @app.route('/')
    def home():
        if os.path.exists(index_path):
            return send_from_directory(app.static_folder, 'index.html')
        return 'Frontend no compilado. Ejecuta `npm run build` en la carpeta frontend.', 503

    @app.route('/robots.txt')
    def robots():
        return send_from_directory(app.static_folder, 'robots.txt')

    @app.route('/<path:path>')
    def spa(path):
        if path.startswith(('api/', 'static/')):
            abort(404)
        if os.path.exists(index_path):
            return send_from_directory(app.static_folder, 'index.html')
        abort(404)

    return app
