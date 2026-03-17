const database = require('../models');
const uuid = require('uuid');

class PermissoesService {
	async criar(dto) {
		const permissao = await database.permissoes.findOne({
			where: {
				nome: dto.nome
			}
		});
		if (permissao) {
			throw new Error("Permissão já cadastrada.");
		}
		try {
			const novaPermissao = await database.permissoes.create({
				id: uuid.v4(),
				nome: dto.nome,
				descricao: dto.descricao
			});
			return novaPermissao;
		} catch (err) {
			throw new Error("Erro ao criar permissão");
		}
	}

	async listar() {
		const permissoes = await database.permissoes.findAll();
		return permissoes;
	}

	async pegarPorId(dto) {
		const permissao = await database.permissoes.findOne({
			where: {
				id: dto.id
			}
		});
		if (!permissao) {
			throw new Error("Permissão não encontrada.");
		}
		return permissao;
	}

	async editar(dto) {
		const permissao = await database.permissoes.findOne({
			where: {
				id: dto.id
			}
		});
		if (!permissao) {
			throw new Error("Permissão não encontrada.");
		}
		try {
			permissao.nome = dto.nome;
			permissao.descricao = dto.descricao;
			await permissao.save();
			return await permissao.reload();
		} catch (err) {
			throw new Error("Erro ao editar permissão.");
		}
	}

	async excluir(dto) {
		try {
			await database.permissoes.destroy({
				where: {
					id: dto.id
				}
			})
		} catch (err) {
			throw new Error("Erro ao excluir permissão.");
		}
	}
}

module.exports = PermissoesService;