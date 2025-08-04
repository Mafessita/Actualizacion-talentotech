import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function InicioProfesional() {
  const [citas, setCitas] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    obtenerCitas();
  }, []);

  const obtenerCitas = async () => {
    try {
      const res = await fetch('http://localhost:5000/profesional/citas', {
        method: 'GET',
        credentials: 'include',
      });

      if (!res.ok) {
        throw new Error('No autorizado o error al obtener citas');
      }

      const data = await res.json();
      setCitas(data);
    } catch (err) {
      console.error(err);
      setError('Error al cargar las citas');
    }
  };

  // Función logout
  const handleLogout = async () => {
    try {
      const res = await fetch('http://localhost:5000/login_profesional/profesional/logout', {
        method: 'POST',
        credentials: 'include',
      });

      if (res.ok) {
        navigate('/profesional/login');
      } else {
        setError('Error al cerrar sesión');
      }
    } catch (err) {
      console.error(err);
      setError('Error de red al cerrar sesión');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-green-700 text-white px-6 py-4 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold">Sistema de Citas - Profesional</h1>
        <div>
          <button
            onClick={handleLogout}
            className="bg-green-900 px-4 py-2 rounded hover:bg-green-800 transition"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Contenido */}
      <main className="max-w-6xl mx-auto p-6">
        <h2 className="text-xl font-semibold mb-4">Mis Citas</h2>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {citas.length === 0 ? (
          <p className="text-gray-600">No tienes citas asignadas.</p>
        ) : (
          <div className="overflow-x-auto shadow rounded-lg bg-white">
            <table className="min-w-full table-auto">
              <thead className="bg-green-600 text-white">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Fecha</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Hora</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Cliente</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Servicio</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Sede</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {citas.map(cita => (
                  <tr key={cita.id} className="hover:bg-green-50">
                    <td className="px-6 py-4 whitespace-nowrap">{cita.fecha}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{`${cita.hora_inicio} - ${cita.hora_fin}`}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{cita.cliente}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{cita.servicio}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{cita.sede}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
