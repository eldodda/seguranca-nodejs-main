const PermissoesService = require('../services/permissoesService.js');
const permissoesService = new PermissoesService();

class PermissoesController {
	static async criarPermissao(req, res) {
		const { nome, descricao } = req.body;
		try {
			const permissao = await permissoesService.criar({ nome, descricao });
			res.status(201).send(permissao);
		} catch (err) {
			res.status(400).send({ message: err.message });
		}
	}

	static async listarPermissoes(req, res) {
		const permissoes = await permissoesService.listar();
		try {
			res.status(200).send(permissoes);
		} catch (err) {
			res.status(400).send({ message: err.message });
		}
	}

	static async pegarPermissaoPorId(req, res) {
		const id = req.params.id;
		try {
			const permissao = await permissoesService.pegarPorId({ id });
			res.status(200).send(permissao);
		} catch (err) {
			res.status(400).send({ message: err.message });
		}
	}

	static async atualizarPermissao(req, res) {
		const id = req.params.id;
		const { nome, descricao } = req.body;
		try {
			const permissao = await permissoesService.editar({ id, nome, descricao });
			res.status(200).send(permissao);
		} catch (err) {
			res.status(400).send({ message: err.message });
		}
	}

	static async excluirPermissão(req, res) {
		const id = req.params.id;
		try {
			await permissoesService.excluir({ id });
			res.status(200).json({ message: "Permissão excluída" });
		} catch (err) {
			res.status(400).send({ message: err.message });
		}
	}
}

module.exports = PermissoesController;