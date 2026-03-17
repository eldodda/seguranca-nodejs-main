const database = require('../models');
const { hash } = require('bcryptjs');
const uuid = require('uuid');

class UsuarioService {
	async cadastrar(dto) {
		const usuario = await database.usuarios.findOne({
			where: {
				email: dto.email
			}
		})
		if (usuario) {
			throw new Error("Usuário já cadastrado.");
		}

		try {
			const senhaHash = await hash(dto.senha, 8);
			const novoUsuraio = await database.usuarios.create({
				id: uuid.v4(),
				nome: dto.nome,
				email: dto.email,
				senha: senhaHash
			})
			return novoUsuraio;
		} catch (err) {
			throw new Error("Erro ao cadastrar usuário.")
		}

	}

	async pega() {
		const usuarios = await database.usuarios.findAll({
			include: [
				{
					model: database.roles,
					as: 'usuarios_to_roles',
					attributes: ['id', 'nome', 'descricao'],
					through: {
						attributes: [],
					}
				},
				{
					model: database.permissoes,
					as: 'usuarios_to_permissoes',
					attributes: ['id', 'nome', 'descricao'],
					through: {
						attributes: [],
					}
				}
			]
		})

		return usuarios
	}

	async pegaPorId(dto) {
		const usuario = await database.usuarios.findOne({
			include: [
				{
					model: database.roles,
					as: 'usuarios_to_roles',
					attributes: ['id', 'nome', 'descricao'],
					through: {
						attributes: [],
					}
				},
				{
					model: database.permissoes,
					as: 'usuarios_to_permissoes',
					attributes: ['id', 'nome', 'descricao'],
					through: {
						attributes: [],
					}
				}
			]
		});
		if (!usuario) {
			throw new Error("Usuário informado não cadastrado");
		}
		return usuario;
	}

	async atualizar(dto) {
		const usuario = await database.usuarios.findOne({
			where: {
				id: dto.id
			}
		});
		if (!usuario) {
			throw new Error("Usuário informado não cadastrado");
		}
		try {
			usuario.nome = dto.nome;
			usuario.email = dto.email;
			usuario.senha = dto.senha;

			await usuario.save();
			return await usuario.reload();
		} catch (err) {
			throw new Error("Erro ao atualizar usuário");
		}
	}

	async excluir(dto) {
		try {
			await database.usuarios.destroy({
				where: {
					id: dto.id
				}
			})
		} catch (err) {
			throw new Error("Erro ao excluir usuário.")
		}
	}

}

module.exports = UsuarioService