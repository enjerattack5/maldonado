const express = require('express');
const router = express.Router();
const { crearPedido, getPedidos, eliminarPedido } = require('../controllers/pedidoController');

router.post('/create', crearPedido);
router.get('/all', getPedidos);
router.delete('/delete/:id', eliminarPedido);

module.exports = router;