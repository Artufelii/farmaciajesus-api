from flask import (Blueprint, request)

bp = Blueprint('medicina', __name__)

@bp.route('/medicina')
def med():
    return 'medicina'
