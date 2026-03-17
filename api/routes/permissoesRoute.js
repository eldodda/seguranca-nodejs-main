const PermissoesController = require('../controllers/permissoesController.js')
const { Router } = require('express');

const router = Router();

router
	.post('/permissoes', PermissoesController.criarPermissao)
	.get('/permissoes', PermissoesController.listarPermissoes)
	.get('/permissoes/:id', PermissoesController.pegarPermissaoPorId)
	.put('/permissoes/:id', PermissoesController.atualizarPermissao)
	.delete('/permissoes/:id', PermissoesController.excluirPermissão)

module.exports = router;