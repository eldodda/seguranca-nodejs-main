const bodyParser = require('body-parser')
 
const produto = require('./produtoRoute')
const usuario = require('./usuariosRoute')
const auth = require('./authRoute')
const roles = require('./roleRoute')
const permissoes = require('./permissoesRoute')
const seguranca = require('./segurancaRoute.js')

module.exports = app => {
  app.use(
    bodyParser.json(),
    auth,
    usuario,
    produto,
    roles,
    permissoes,
    seguranca
  )
}
