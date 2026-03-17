const database = require('../models');
const uuid = require('uuid');
const Sequelize = require('sequelize');

class SegurancaService {
	async cadastrar(dto) {
		const usuario = await database.usuarios.findOne({
			include: [{
				model: database.roles,
				as: 'usuarios_to_roles',
				attributes: ['id', 'nome', 'descricao']
			}, {
				model: database.permissoes,
				as: 'usuarios_to_permissoes',
				attributes: ['id', 'nome', 'descricao']
			}],
			where: {
				id: dto.usuarioId
			}
		});
		if (!usuario) {
			throw new Error("Usuário não encontrado.");
		}
		const rolesCadastradas = await database.roles.findAll({
			where: {
				id: {
					[Sequelize.Op.in]: dto.roles
				}
			}
		});
		const permissoesCadastradas = await database.permissoes.findAll({
			where: {
				id: {
					[Sequelize.Op.in]: dto.permissoes
				}
			}
		});

		await usuario.setUsuarios_to_roles(rolesCadastradas);
		await usuario.setUsuarios_to_permissoes(permissoesCadastradas);

		const novoUsuario = await database.usuarios.findOne({
			where: {
				id: dto.usuarioId
			},
			include: [
				{
					model: database.roles,
					as: 'usuarios_to_roles',
					attributes: ['id', 'nome', 'descricao']
				},
				{
					model: database.permissoes,
					as: 'usuarios_to_permissoes',
					attributes: ['id', 'nome', 'descricao']
				}
			]
		});
		return novoUsuario;
	}

	async cadastrarPermissoesRole(dto) {
		if (!dto.roleId || !Array.isArray(dto.permissoesId)) {
			throw new Error('roleId e permissoesId são obrigatórios.');
		}

		const role = await database.roles.findOne({
			where: { id: dto.roleId },
			include: [
				{
					model: database.permissoes,
					as: 'roles_to_permissoes',
					attributes: ['id', 'nome', 'descricao']
				}
			]
		});
		if (!role) {
			throw new Error("Role não cadastrada.")
		}

		const permissoesCadastradas = await database.permissoes.findAll({
			where: {
				id: {
					[Sequelize.Op.in]: dto.permissoesId
				}
			}
		});

		await role.setRoles_to_permissoes(permissoesCadastradas);

		const novaRole = await database.roles.findOne({
			include: [
				{
					model: database.permissoes,
					as: 'roles_to_permissoes',
					attributes: ['id', 'nome', 'descricao']
				}
			],
			where: {
				id: dto.roleId
			}
		});
		return novaRole;
	}

}

module.exports = SegurancaService;