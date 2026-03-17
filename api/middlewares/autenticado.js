const { verify, decode } = require('jsonwebtoken');
const jsonSecret = require('../config/jsonSecret');

module.exports = async (req, res, next) => {
	const token = req.headers.authorization;
	if (!token) {
		return res.status(401).send("Token de acesso não informado")
	}
	const [, accessToken] = token.split(" ");
	if (!accessToken) {
		return res.status(401).send("Token de acesso inválido")
	}
	try {
		verify(accessToken, jsonSecret.secret);
		const { id, email } = await decode(accessToken);
		req.usuarioId = id;
		req.usuarioEmail = email;
		return next();
	} catch (err) {
		return res.status(401).send("Usuário não autorizado.")
	}
}