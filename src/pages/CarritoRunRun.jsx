import React, { useContext } from 'react'
import { Carro } from '../context'
import { Tarjet } from '../components'
import { useNavigate } from 'react-router'
import ApiTicket from '../service/ApiTicket'

export function CarritoRunRun({isOpen, toggleCart}) {
  const {carr, borrarTodo} = useContext(Carro)
  const navigate = useNavigate()

  const guardarPedido = async () => {
    const total = carr.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    const pedido = { productos: carr, total };

    await ApiTicket.crearDatos(pedido);

    localStorage.setItem("ultimoPedido", JSON.stringify(pedido));

    borrarTodo();
    navigate("/ticket");
  }

  return (
    <aside className={`fixed top-0 right-0 h-full w-80 bg-white shadow-xl transform
    transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
      
      <div className='p-4 border-b flex justify-between'>
        <h2 className='text-lg font-bold'>Carrito</h2>
        <button onClick={toggleCart}>X</button>
      </div>

      <div className='p-4 space-y-4 overflow-y-auto'>
        {carr.map(x => (<Tarjet key={x._id} producto={x}/>))}
      </div>

      <div className='p-4'>
        <button 
          onClick={guardarPedido}
          className='w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-bold transition'>
          Ticket
        </button>
      </div>

    </aside>
  )
}