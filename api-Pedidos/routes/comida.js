const express = require('express');
const router = express.Router();
const { getComidas, createComida } = require('../controllers/comidaController');
const { upload } = require('../config/cloudinary');

router.get('/buscar', getComidas);
router.post('/create', upload.single('imagen'), createComida);

module.exports = router;