const { Router } = require('express');
const RoleController = require('../controllers/roleController');

const router = Router();

router
	.post('/roles', RoleController.cadastrarRole)
	.get('/roles', RoleController.listarRoles)
	.get('/roles/:id', RoleController.pegarRolePorId)
	.put('/roles/:id', RoleController.editaRole)
	.delete('/roles/:id', RoleController.excluiRole)

module.exports = router;