const mongoose = require('mongoose');

const pedidoSchema = new mongoose.Schema({
  productos: [
    {
      nombre:   { type: String },
      precio:   { type: Number },
      cantidad: { type: Number },
    }
  ],
  total: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Pedido', pedidoSchema);