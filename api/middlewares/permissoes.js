const database = require('../models');

const permissoes = (listaPermissoes) => {
	return async (req, res, next) => {
		const { usuarioId } = req;
		const usuario = await database.usuarios.finOne({
			include: [
				{
					model: database.permissoes,
					as: 'usuario_to_permissoes',
					attributes: ['id', 'nome']
				}
			],
			where: {
				id: usuarioId
			}
		});
		if (!usuario) {
			return res.status(401).send("Usuário não cadastrado.");
		}
		const permissoesCadastradas = usuario.usuarios_permissoes
			.map((permissao) => permissao.nome)
			.some((permissao) => listaPermissoes.includes(permissao));

		if (!permissoesCadastradas) {
			return res.status(401).send("Usuário não possui acesso a esta rota.");
		}

		return next();
	}
}

module.exports = permissoes;