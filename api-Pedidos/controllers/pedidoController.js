const Pedido = require('../models/Pedido');

exports.crearPedido = async (req, res) => {
  try {
    const { productos, total } = req.body;
    const pedido = await Pedido.create({ productos, total });
    res.status(201).json(pedido);
  } catch (err) {
    res.status(500).json({ message: 'Error al crear pedido' });
  }
};

exports.getPedidos = async (req, res) => {
  try {
    const pedidos = await Pedido.find().sort({ createdAt: -1 });
    res.json(pedidos);
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.eliminarPedido = async (req, res) => {
  try {
    await Pedido.findByIdAndDelete(req.params.id);
    res.json({ message: 'Pedido eliminado' });
  } catch (err) {
    res.status(500).json({ message: 'Error al eliminar' });
  }
};