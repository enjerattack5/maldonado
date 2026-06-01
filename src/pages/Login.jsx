// Archivo: Sistema-de-Pedidos-master/src/pages/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router";

export function Login() {
  const [nombre, setNombre] = useState("");
  const [contraseña, setContraseña] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/usuario/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, contraseña })
      });

      const data = await res.json();

      if (res.ok) {
        alert(data.message);
        // Aquí podrías redirigir según el rol
        navigate("/home"); 
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Error al conectar con el servidor. ¿Está encendido?");
    }
  };

  return 
   return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg w-96">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800 dark:text-white">
          Log In
        </h1>
        
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Usuario</label>
            <input
              type="text"
              placeholder="Username"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full p-2 border rounded mt-1"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
            <input
              type="password"
              placeholder="Password"
              value={contraseña}
              onChange={(e) => setContraseña(e.target.value)}
              className="w-full p-2 border rounded mt-1"
            />
          </div>

          <button
            type="button"
            onClick={handleLogin}
            className="w-full bg-blue-500 text-white p-2 rounded mt-4 hover:bg-blue-600 transition"
          >
            Pasar
          </button>
        </form>
      </div>
    </div>
  );
} 