const express = require('express');
const UsuarioController = require('../controllers/usuarioController.js');
const autenticado = require('../middlewares/autenticado.js')

const router = express.Router();
router.use(autenticado)

router
	.post('/usuarios', UsuarioController.cadastrarUsuario)
	.get('/usuarios', UsuarioController.getUsuarios)
	.get('/usuarios/:id', UsuarioController.getUsuarioPorId)
	.put('/usuarios/:id', UsuarioController.atualizarUsuario)
	.delete('/usuarios/:id', UsuarioController.excluirUsuario)

module.exports = router