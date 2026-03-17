const database = require('../models');

const roles = (listaRoles) => {
	return async (req, res, next) => {
		const { usuarioId } = req;
		const usuario = await database.usuarios.findOne({
			include: [
				{
					model: database.roles,
					as: 'usuarios_to_roles',
					attributes: ['id', 'nome']
				}
			],
			where: {
				id: usuarioId
			}
		});
		if (!usuario) {
			return res.status(401).send("Usuário não existente.");
		}
		const rolesCadastradas = usuario.usuarios_to_roles
			.map((role) => role.nome)
			.some((role) => listaRoles.includes(role));
		
		if(!rolesCadastradas){
			return res.status(401).send("Usu´rio não possui acesso a esta rota.");
		}

		return next();
	}
}

module.exports = roles;