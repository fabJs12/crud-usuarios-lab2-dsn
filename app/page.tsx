"use client";
import { useState, useEffect } from "react";

// Definimos el tipo de dato para TypeScript
type Usuario = {
  id: number;
  nombre: string;
  rol: string;
};

export default function Home() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [nombre, setNombre] = useState("");
  const [rol, setRol] = useState("");
  // Estado para saber si estamos editando y qué ID
  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchUsuarios = async () => {
    const res = await fetch("/api/usuarios");
    const data = await res.json();
    setUsuarios(data);
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre || !rol) return;
    
    if (editingId) {
      // Si hay un ID en edición, hacemos un PUT (Actualizar)
      await fetch(`/api/usuarios/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, rol }),
      });
    } else {
      // Si no hay ID, hacemos un POST (Crear)
      await fetch("/api/usuarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, rol }),
      });
    }
    
    // Limpiamos el formulario y recargamos
    setNombre("");
    setRol("");
    setEditingId(null);
    fetchUsuarios();
  };

  // Función para preparar la edición
  const handleEdit = (usuario: Usuario) => {
    setNombre(usuario.nombre);
    setRol(usuario.rol);
    setEditingId(usuario.id);
  };

  // Función para cancelar la edición
  const handleCancelEdit = () => {
    setNombre("");
    setRol("");
    setEditingId(null);
  };

  const handleDelete = async (id: number) => {
    await fetch(`/api/usuarios/${id}`, { method: "DELETE" });
    fetchUsuarios();
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-blue-400">
          CRUD de Usuarios - Laboratorio Nube
        </h1>

        <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-lg shadow-lg mb-8 flex gap-4 items-end flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium mb-2 text-gray-300">Nombre completo</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full p-2 rounded bg-gray-700 border border-gray-600 focus:border-blue-500 outline-none"
              placeholder="Ejm. Juan Pérez"
              required
            />
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium mb-2 text-gray-300">Rol</label>
            <input
              type="text"
              value={rol}
              onChange={(e) => setRol(e.target.value)}
              className="w-full p-2 rounded bg-gray-700 border border-gray-600 focus:border-blue-500 outline-none"
              placeholder="Ejm. Profesor"
              required
            />
          </div>
          
          <div className="flex gap-2 h-[42px]">
            <button 
              type="submit" 
              className={`${editingId ? 'bg-yellow-600 hover:bg-yellow-500' : 'bg-blue-600 hover:bg-blue-500'} px-6 py-2 rounded font-bold transition-colors`}
            >
              {editingId ? 'Actualizar' : 'Agregar'}
            </button>
            
            {editingId && (
              <button 
                type="button" 
                onClick={handleCancelEdit}
                className="bg-gray-600 hover:bg-gray-500 px-4 py-2 rounded font-bold transition-colors"
              >
                Cancelar
              </button>
            )}
          </div>
        </form>

        <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden border border-gray-700">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-700">
                <th className="p-4 font-semibold text-gray-300">ID</th>
                <th className="p-4 font-semibold text-gray-300">Nombre</th>
                <th className="p-4 font-semibold text-gray-300">Rol</th>
                <th className="p-4 font-semibold text-gray-300 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-gray-400">
                    No hay usuarios. ¡Agrega el primero!
                  </td>
                </tr>
              ) : (
                usuarios.map((usuario) => (
                  <tr key={usuario.id} className="hover:bg-gray-750 border-t border-gray-700">
                    <td className="p-4 text-gray-400">{usuario.id}</td>
                    <td className="p-4 font-medium">{usuario.nombre}</td>
                    <td className="p-4 text-gray-300">{usuario.rol}</td>
                    <td className="p-4 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(usuario)}
                          className="bg-yellow-600 hover:bg-yellow-500 text-white px-3 py-1 rounded text-sm transition-colors"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDelete(usuario.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}