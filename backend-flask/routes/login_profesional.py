from flask import Blueprint, request, jsonify, make_response
from flask_jwt_extended import (
    create_access_token,
    set_access_cookies,
    jwt_required,
    get_jwt_identity,
    unset_jwt_cookies
)
from models import Profesional

login_profesional_bp = Blueprint("login_profesional", __name__)

# LOGIN
@login_profesional_bp.route("/profesional/login", methods=["POST"])
def login_profesional():
    try:
        if not request.is_json:
            return jsonify({"error": "Content-Type debe ser application/json"}), 400

        data = request.get_json()
        correo = data.get("email")
        contrasena = data.get("contrasena")

        if not correo or not contrasena:
            return jsonify({"error": "Correo y contraseña son requeridos"}), 400

        profesional = Profesional.query.filter_by(correo=correo).first()
        if not profesional:
            return jsonify({"error": "Credenciales incorrectas"}), 401

        if not profesional.verificar_contrasena(contrasena):
            return jsonify({"error": "Contraseña incorrecta"}), 401

        # Crear token y devolverlo en cookie
        access_token = create_access_token(identity={"id": profesional.id, "rol": "profesional"})
        response = jsonify({"mensaje": "Inicio de sesión exitoso", "profesional_id": profesional.id})
        set_access_cookies(response, access_token)
        return response, 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500

# PANEL DE PROFESIONAL
@login_profesional_bp.route("/profesional", methods=["GET"])
@jwt_required()
def panel_profesional():
    profesional_id = get_jwt_identity()
    return jsonify({"mensaje": f"Bienvenido, profesional con ID {profesional_id}"}), 200

# LOGOUT
@login_profesional_bp.route("/profesional/logout", methods=["POST"])
def logout_profesional():
    response = make_response(jsonify({"mensaje": "Sesión cerrada"}))
    unset_jwt_cookies(response)
    return response, 200

@login_profesional_bp.route("/profesional/perfil", methods=["GET"])
@jwt_required()
def perfil_profesional():
    identidad = get_jwt_identity()

    if not identidad or identidad.get("rol") != "profesional":
        return jsonify({"error": "No autorizado"}), 401

    profesional = Profesional.query.get(identidad["id"])
    if not profesional:
        return jsonify({"error": "Profesional no encontrado"}), 404

    return jsonify(profesional.to_dict()), 200
