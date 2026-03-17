const SegurancaService = require('../services/segurancaService.js');
const segurancaService = new SegurancaService();

class SegurancaController {
	static async cadastrarACL(req, res) {
		const { roles, permissoes } = req.body;
		const { usuarioId } = req;
		try {
			const acl = await segurancaService.cadastrar({ roles, permissoes, usuarioId });
			res.status(201).send(acl);
		} catch (err) {
			res.status(400).send({ message: err.message })
		}
	}

	static async cadastrarPermissoesRoles(req, res) {
		const { roleId, permissoesId } = req.body;
		try {
			const permissoesRoles = await segurancaService.cadastrarPermissoesRole({roleId, permissoesId});
			res.status(201).send(permissoesRoles);
		} catch (err) {
			res.status(400).send({ message: err.message });
		}
	}
}

module.exports = SegurancaController;