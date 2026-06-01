const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

exports.register = async (req, res) => {
  try {
    const { nombre, contraseña, rol } = req.body;

    const existe = await Usuario.findOne({ nombre });
    if (existe) return res.status(400).json({ message: 'El usuario ya existe' });

    const hash = await bcrypt.hash(contraseña, 10);
    const usuario = await Usuario.create({ nombre, contraseña: hash, rol: rol || 'user' });

    res.status(201).json({ message: 'Usuario creado', usuario: { id: usuario._id, rol: usuario.rol } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al guardar en BD' });
  }
};

exports.login = async (req, res) => {
  try {
    const { nombre, contraseña } = req.body;

    const usuario = await Usuario.findOne({ nombre });
    if (!usuario) return res.status(400).json({ message: 'Usuario o contraseña incorrectos' });

    const match = await bcrypt.compare(contraseña, usuario.contraseña);
    if (!match) return res.status(400).json({ message: 'Usuario o contraseña incorrectos' });

    const token = jwt.sign(
      { id: usuario._id, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({
      token,
      usuario: { id: usuario._id, nombre: usuario.nombre, rol: usuario.rol }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};