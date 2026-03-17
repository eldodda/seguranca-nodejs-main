const database = require('../models');
const { compare } = require('bcryptjs');
const { sign } = require('jsonwebtoken');
const jsonSecret = require('../config/jsonSecret.js');

class AuthService {
	async login(dto) {
		const usuario = await database.usuarios.findOne({
			attributes: ['id', 'email', 'senha'],
			where: {
				email: dto.email
			}
		});
		if (!usuario) {
			throw new Error("Usuário informado não cadastrado");
		}

		const accessToken = sign({
			id: usuario.id,
			email: usuario.email
		}, jsonSecret.secret, {
			expiresIn: 86400
		});

		const senhasIguais = await compare(dto.senha, usuario.senha);
		if (!senhasIguais) {
			throw new Error("Usuário e/ou senha inválido.");
		} else {
			return { accessToken };
		}

	}
}

module.exports = AuthService;