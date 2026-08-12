from functools import wraps

from flask import Blueprint, request, jsonify, current_app

bp = Blueprint('auth', __name__)


@bp.route('/api/admin/login', methods=['POST'])
def login():
    data = request.get_json(silent=True) or {}
    password = (data.get('password') or '').strip()

    if password and password == current_app.config['ADMIN_PASSWORD']:
        return jsonify({'token': current_app.config['ADMIN_TOKEN']})

    return jsonify({'error': 'Contraseña incorrecta'}), 401


def require_admin(f):
    @wraps(f)
    def wrapper(*args, **kwargs):
        header = request.headers.get('Authorization', '')
        token = header[len('Bearer '):] if header.startswith('Bearer ') else ''
        if not token or token != current_app.config['ADMIN_TOKEN']:
            return jsonify({'error': 'No autorizado'}), 401
        return f(*args, **kwargs)
    return wrapper
