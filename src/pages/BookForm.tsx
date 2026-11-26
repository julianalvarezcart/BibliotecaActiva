import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
// import { api } from '../api'; 

export default function BookForm() {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [form, setForm] = useState({
    title: '', author: '', isbn: '', stock: 1, status: 'DISPONIBLE'
  });

  useEffect(() => {
    if (isEditing) {
      setForm({ title: "Libro de Prueba", author: "Autor X", isbn: "123-456", stock: 3, status: "DISPONIBLE" });
    }
  }, [id]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert(isEditing ? 'Libro actualizado' : 'Libro creado');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-md w-full max-w-md border border-gray-200">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          {isEditing ? 'Editar Libro' : 'Registrar Libro'}
        </h2>
        
        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Título del Libro *</label>
            <input required type="text" className="w-full border p-2 rounded" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Autor *</label>
            <input required type="text" className="w-full border p-2 rounded" value={form.author} onChange={e => setForm({...form, author: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">ISBN *</label>
            <input required type="text" className="w-full border p-2 rounded" value={form.isbn} onChange={e => setForm({...form, isbn: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Stock</label>
              <input required type="number" min="0" className="w-full border p-2 rounded" value={form.stock} onChange={e => setForm({...form, stock: Number(e.target.value)})} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Estado</label>
              <select className="w-full border p-2 rounded" value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
                <option value="DISPONIBLE">DISPONIBLE</option>
                <option value="PRESTADO">PRESTADO</option>
                <option value="MANTENIMIENTO">MANTENIMIENTO</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <button type="button" onClick={() => navigate('/dashboard')} className="w-full bg-gray-200 p-2 rounded">Cancelar</button>
          <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded">Guardar</button>
        </div>
      </form>
    </div>
  );
}