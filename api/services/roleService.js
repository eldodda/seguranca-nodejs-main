const { where } = require('sequelize');
const database = require('../models');
const uuid = require('uuid');

class RoleService {
	async cadastrar(dto) {
		const role = await database.roles.findOne({
			where: {
				nome: dto.nome
			}
		});
		if (role) {
			throw new Error("Role já cadastrada.");
		}
		try {
			const newRole = await database.roles.create({
				id: uuid.v4(),
				nome: dto.nome,
				descricao: dto.descricao
			});
			return newRole;
		} catch (err) {
			throw new Error("Erro ao cadastrar role.");

		}
	}

	async pegar() {
		const roles = await database.roles.findAll();
		return roles;
	}

	async pegarPorId(dto) {
		const role = await database.roles.findOne({
			where: {
				id: dto.id
			}
		});
		if (!role) {
			throw new Error("Nenhum role correspondente ao ID informado.");
		}
		return role;
	}

	async editar(dto) {
		const role = await database.roles.findOne({
			where: {
				id: dto.id
			}
		});
		if (!role) {
			throw new Error("Nenhum role correspondente ao ID informado.");
		}
		try {
			role.nome = dto.nome;
			role.descricao = dto.descricao;

			await role.save();
			return await role.reload();
		} catch (err) {
			res.status(400).send("Erro ao atualizar role.");
		}
	}

	async excluir(dto) {
		try {
			await database.roles.destroy({
				where:{
					id: dto.id
				}
			});
		} catch (err) {
			res.status(400).send({ message: err.message });
		}
	}
}

module.exports = RoleService;