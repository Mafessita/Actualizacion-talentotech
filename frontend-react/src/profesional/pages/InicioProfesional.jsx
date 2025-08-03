import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useAutorizarProfesional from "../hooks/useAutorizarProfesional";
import useCitasProfesional from "../hooks/useCitasProfesional";

const CitasProfesional = () => {
  const { isLoading, isAuthorized, profesional } = useAutorizarProfesional();
  const { citas, cargarCitas } = useCitasProfesional();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !isAuthorized) {
      navigate("/profesional/login");
    }
  }, [isLoading, isAuthorized]);

  if (isLoading) return <p>Cargando...</p>;

  return (
    <div className="bg-gray-100 font-sans min-h-screen">
      <Navbar nombre={profesional.nombre} />
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Mis citas asignadas</h1>
        <table className="w-full table-auto border border-gray-300 text-sm">
          <thead className="bg-blue-100">
            <tr>
              <th className="px-2 py-1 border">Fecha</th>
              <th className="px-2 py-1 border">Hora Inicio</th>
              <th className="px-2 py-1 border">Hora Fin</th>
              <th className="px-2 py-1 border">Cliente</th>
              <th className="px-2 py-1 border">Servicio</th>
              <th className="px-2 py-1 border">Sede</th>
            </tr>
          </thead>
          <tbody>
            {citas.map((cita) => (
              <tr key={cita.id} className="text-center">
                <td className="border px-2 py-1">{cita.fecha}</td>
                <td className="border px-2 py-1">{cita.hora_inicio}</td>
                <td className="border px-2 py-1">{cita.hora_fin}</td>
                <td className="border px-2 py-1">{cita.paciente}</td>
                <td className="border px-2 py-1">{cita.servicio}</td>
                <td className="border px-2 py-1">{cita.sede}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CitasProfesional;
