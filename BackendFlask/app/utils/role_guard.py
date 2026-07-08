from flask_jwt_extended import get_jwt

def require_role(role):
    def wrapper():
        claims = get_jwt()
        if claims.get("role") != role:
            return False
        return True
    return wrapper
