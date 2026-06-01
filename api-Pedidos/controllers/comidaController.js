const Comida = require('../models/Comida');

exports.getComidas = async (req, res) => {
  try {
    const comidas = await Comida.find();
    res.json(comidas);
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.createComida = async (req, res) => {
  try {
    const { nombre, precio, categoria, descripcion } = req.body;
    const jpn = req.file ? req.file.path : '';
    const comida = await Comida.create({ nombre, precio, categoria, descripcion, jpn });
    res.status(201).json(comida);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al crear comida' });
  }
};