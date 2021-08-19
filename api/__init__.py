from flask import (Flask, render_template, send_from_directory)
from flask_cors import CORS

def create_app():
    app = Flask(__name__, static_url_path='', static_folder='static' )

    CORS(app)

    from .routes import medicina
    from .routes import client
    from .routes import classes

    app.register_blueprint(medicina.bp)
    app.register_blueprint(client.bp)
    app.register_blueprint(classes.bp)

    @app.route('/', defaults={'path': ''})
    def serve(path):
        return send_from_directory(app.static_folder, 'build/index.html')

    return app
