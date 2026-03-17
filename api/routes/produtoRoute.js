const { Router } = require('express')
const ProdutoController = require('../controllers/produtoController')
const roles = require('../middlewares/roles')
const permissoes = require('../middlewares/permissoes');

const router = Router()

router
  .post('/produto', roles(["Gerente"]), ProdutoController.cadastrarProduto)
  .get('/produto', roles(["Gerente", "Estoque"]), ProdutoController.buscarTodosProdutos)
  .get('/produto/:id', ProdutoController.buscarProdutoPorId)
  .delete('/produto/:id', ProdutoController.deletarProdutoPorId)
  .put('/produto/:id', roles(["Gerente", "Estoque"]), ProdutoController.editarProduto)

module.exports = router