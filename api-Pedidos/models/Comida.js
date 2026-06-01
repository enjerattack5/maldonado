const mongoose = require('mongoose');

const comidaSchema = new mongoose.Schema({
  nombre:      { type: String, required: true },
  precio:      { type: Number, required: true },
  categoria:   { type: String, required: true },
  jpn:         { type: String },
  descripcion: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Comida', comidaSchema);