const RoleService = require('../services/roleService.js');
const roleService = new RoleService();

class RoleController {
	static async cadastrarRole(req, res) {
		const { nome, descricao } = req.body;
		try {
			const role = await roleService.cadastrar({ nome, descricao });
			res.status(201).send(role)
		} catch (err) {
			res.status(400).send({ message: err.message });
		}
	}

	static async listarRoles(req, res) {
		try {
			const roles = await roleService.pegar();
			res.status(200).send(roles);
		} catch (err) {
			res.status(400).send({ message: err.message })
		}
	}

	static async pegarRolePorId(req, res) {
		const id = req.params.id;
		try {
			const role = await roleService.pegarPorId({ id });
			res.status(200).json(role);
		} catch (err) {
			res.status(400).send({ message: err.message });
		}
	}

	static async editaRole(req, res) {
		const id = req.params.id;
		const { nome, descricao } = req.body;
		try {
			const role = await roleService.editar({ id, nome, descricao });
			res.status(200).json(role);
		} catch (err) {
			res.status(400).send({ message: err.message });
		}
	}

	static async excluiRole(req, res){
		const id = req.params.id;
		try {
			await roleService.excluir({ id });
			res.status(200).json({ message: 'Role excluída' });
		} catch (err) {
			res.status(400).send({ message: err.message });
		}
	}
}

module.exports = RoleController;
