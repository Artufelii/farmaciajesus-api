from flask import (Flask, render_template, send_from_directory)
from flask_cors import CORS

def create_app():
    app = Flask(__name__)

    CORS(app)

    from .routes import medicina
    from .routes import client
    from .routes import classes

    app.register_blueprint(medicina.bp)
    app.register_blueprint(client.bp)
    app.register_blueprint(classes.bp)

    return app
