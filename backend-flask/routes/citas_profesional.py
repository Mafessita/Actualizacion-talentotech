from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import Cita, db

citas_profesional_bp = Blueprint("citas_profesional", __name__)

@citas_profesional_bp.route("/citas", methods=["GET"])
@jwt_required()
def obtener_citas_profesional():
    usuario = get_jwt_identity()
    profesional_id = usuario.get("id")

    citas = Cita.query.filter_by(profesionales_id=profesional_id).all()

    citas_activas = [cita for cita in citas if cita.estado != "cancelada"]

    resultado = []
    for cita in citas_activas:
        resultado.append({
            "id": cita.id,
            "fecha": cita.fecha.isoformat(),
            "hora_inicio": cita.hora_inicio.strftime('%H:%M:%S'),
            "hora_fin": cita.hora_fin.strftime('%H:%M:%S'),
            "paciente": f"{cita.cliente.nombre} {cita.cliente.apellido}" if cita.cliente else None,
            "servicio": cita.servicio.nombre if cita.servicio else None,
            "sede": cita.sede.nombre if cita.sede else None,
            "estado": cita.estado
        })

    return jsonify(resultado), 200
