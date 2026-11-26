import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '', fullName: '' });
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert('Usuario registrado con éxito (simulado)');
    navigate('/login');
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-96 flex flex-col gap-4">
        <h2 className="text-2xl mb-2 font-bold text-center text-gray-800">Registro</h2>
        
        <input type="text" placeholder="Nombre completo" className="w-full border p-2 rounded" 
               onChange={e => setForm({...form, fullName: e.target.value})} required />
        <input type="text" placeholder="Username" className="w-full border p-2 rounded" 
               onChange={e => setForm({...form, username: e.target.value})} required />
        <input type="email" placeholder="Correo electrónico" className="w-full border p-2 rounded" 
               onChange={e => setForm({...form, email: e.target.value})} required />
        <input type="password" placeholder="Contraseña" className="w-full border p-2 rounded" 
               onChange={e => setForm({...form, password: e.target.value})} required />
        
        <button type="submit" className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600 mt-2">
          Registrarse
        </button>
        <p className="text-center text-sm">
          ¿Ya tienes cuenta? <Link to="/login" className="text-blue-500">Inicia sesión</Link>
        </p>
      </form>
    </div>
  );
}