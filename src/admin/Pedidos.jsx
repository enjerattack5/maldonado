import { useState, useEffect } from "react";
import api from "../api/conectarAxios";

export function Pedidos() {
  const [pedidos, setPedidos] = useState([]);

  const cargarPedidos = async () => {
    const { data } = await api.get('/pedido/all');
    setPedidos(data);
  };

  const eliminarPedido = async (id) => {
    await api.delete(`/pedido/delete/${id}`);
    cargarPedidos();
  };

  useEffect(() => { cargarPedidos() }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-slate-800">Pedidos entrantes</h1>

      {pedidos.length === 0 ? (
        <p className="text-gray-500">No hay pedidos pendientes</p>
      ) : (
        <div className="space-y-4">
          {pedidos.map((pedido) => (
            <div key={pedido._id} className="bg-white rounded-2xl shadow p-5 border border-gray-100">
              
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs text-gray-400">
                  {new Date(pedido.createdAt).toLocaleString()}
                </span>
                <button
                  onClick={() => eliminarPedido(pedido._id)}
                  className="bg-red-500 hover:bg-red-600 text-white text-sm px-4 py-1.5 rounded-lg font-semibold transition"
                >
                  ✓ Completado
                </button>
              </div>

              <div className="space-y-1 mb-3">
                {pedido.productos.map((p, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span>{p.nombre} x{p.cantidad}</span>
                    <span className="text-gray-500">${(p.precio * p.cantidad).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between font-bold text-base border-t pt-2">
                <span>Total</span>
                <span className="text-green-600">${pedido.total.toFixed(2)}</span>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}