const UsuarioService = require('../services/usuarioService.js');
const usuarioService = new UsuarioService();

class UsuarioController {
	static async cadastrarUsuario(req, res) {
		const { nome, email, senha } = req.body;
		try {
			const usuario = await usuarioService.cadastrar({ nome, email, senha });
			res.status(201).send(usuario);
		} catch (err) {
			res.status(400).send({ message: err.message })
		}
	}

	static async getUsuarios(req, res) {
		try {
			const usuarios = await usuarioService.pega();
			res.status(200).json(usuarios);
		} catch (err) {
			res.status(400).send({ message: err.message });
		}
	}

	static async getUsuarioPorId(req, res) {
		const id = req.params;
		try {
			const buscado = await usuarioService.pegaPorId(id);
			res.status(200).json(buscado);
		} catch (err) {
			res.status(400).send({ message: err.message });
		}
	}

	static async atualizarUsuario(req, res) {
		const { id } = req.params;
		const { nome, email, senha } = req.body;

		try {
			const usuario = await usuarioService.atualizar({ id, nome, email, senha });
			res.status(200).json(usuario).send(`Usuário "${usuario}" atualizado com sucesso.`)
		} catch (err) {
			res.status(400).send({ message: err.message });
		}
	}

	static async excluirUsuario(req, res) {
		const id = req.params;
		try {
			await usuarioService.excluir(id);
			res.status(200).send("Usuário excluído com sucesso.")
		} catch (err) {
			res.status(400).send({message: err.message});
		}
	}
}

module.exports = UsuarioController;