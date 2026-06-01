const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/usuario', require('./routes/usuario'));
app.use('/api/usuario', require('./routes/usuario'));
app.use('/api/comida', require('./routes/comida')); // agrega esta línea
// Conexión a MongoDB + arrancar servidor
app.use('/api/usuario', require('./routes/usuario'));
app.use('/api/comida', require('./routes/comida'));
app.use('/api/pedido', require('./routes/pedido')); // agrega esta
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log(' MongoDB conectado');
    app.listen(4000, () => console.log('Servidor en http://localhost:4000'));
  })
  .catch(err => console.error('Error MongoDB:', err));