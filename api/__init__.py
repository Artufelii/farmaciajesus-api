from flask import (Flask)
from flask_cors import CORS

def create_app(ar1, arg2):
    app = Flask(__name__)

    CORS(app)

    from .routes import medicina
    from .routes import client
    from .routes import classes

    app.register_blueprint(medicina.bp)
    app.register_blueprint(client.bp)
    app.register_blueprint(classes.bp)

    return app
