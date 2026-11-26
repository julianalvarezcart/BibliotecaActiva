import { useEffect, useState } from 'react';
import { api } from '../api';

interface Material {
  id: number;
  title: string;
  author: string;
  category: string;
  availableCopies: number;
  description: string;
}

export default function Dashboard() {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchMaterials = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await api.get(`/materials?page=${page}&size=5`);
      
      // Protegemos por si la API devuelve algo distinto
      if (res.data && Array.isArray(res.data.items)) {
        setMaterials(res.data.items);
        setTotalPages(res.data.totalPages || 1);
      } else {
        setMaterials([]); // Si no hay items, ponemos un arreglo vacío
        setTotalPages(1);
      }
    } catch (error: any) {
      console.error("Error cargando materiales", error);
      setErrorMsg(error.response?.data?.message || 'Error al conectar con la API');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMaterials();
  }, [page]);

  const handleLoan = async (id: number) => {
    const days = prompt('¿Cuántos días deseas el préstamo? (1-7)', '3');
    if (!days) return;

    try {
      await api.post(`/materials/${id}/loans`, { days: Number(days) });
      alert('¡Préstamo exitoso!');
      fetchMaterials(); 
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error al prestar el material');
    }
  };

  if (loading) return <p className="text-center mt-10 font-bold text-gray-500">Cargando catálogo...</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Catálogo de Materiales</h1>

        {errorMsg && <p className="bg-red-100 text-red-700 p-4 rounded mb-4">{errorMsg}</p>}

        {materials.length === 0 && !errorMsg ? (
          <p className="text-center text-gray-500 mt-10">No hay materiales registrados o no se encontraron resultados.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {materials.map((m) => (
              <div key={m.id} className="bg-white rounded-xl shadow-sm border p-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-xl text-gray-800 mb-2">{m.title}</h3>
                  <p className="text-sm text-gray-600"><span className="font-medium">Autor:</span> {m.author}</p>
                  <p className="text-sm text-gray-600"><span className="font-medium">Categoría:</span> {m.category}</p>
                  <p className="text-sm text-gray-600 mb-4"><span className="font-medium">Disponibles:</span> {m.availableCopies}</p>
                </div>
                
                <button 
                  onClick={() => handleLoan(m.id)}
                  disabled={m.availableCopies === 0}
                  className={`w-full p-2 rounded text-white mt-4 font-medium transition-colors ${m.availableCopies === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
                >
                  {m.availableCopies === 0 ? 'Sin copias' : 'Solicitar Préstamo'}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Paginación */}
        <div className="flex justify-center items-center mt-10 gap-4">
          <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="px-4 py-2 bg-white border rounded shadow-sm disabled:opacity-50">Anterior</button>
          <span className="text-sm font-medium">Página {page} de {totalPages}</span>
          <button disabled={page >= totalPages} onClick={() => setPage(page + 1)} className="px-4 py-2 bg-white border rounded shadow-sm disabled:opacity-50">Siguiente</button>
        </div>
      </div>
    </div>
  );
}