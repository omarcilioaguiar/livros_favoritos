const livrosController = require('../controllers/livrosController');

function router(req, res) {
  try {
    const { method, url } = req;
    const urlParts = url.split('/').filter(part => part);

    // Middleware para parsear JSON no body
    if (method === 'POST' || method === 'PUT') {
      let body = '';

      req.on('data', chunk => {
        body += chunk.toString();
      });

      req.on('end', () => {
        try {
          const bodyJson = body ? JSON.parse(body) : {};
          rotear(method, urlParts, res, bodyJson);
        } catch (error) {
          res.statusCode = 400;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({
            sucesso: false,
            mensagem: 'JSON inválido no body',
            erro: error.message
          }));
        }
      });
    } else {
      rotear(method, urlParts, res);
    }
  } catch (error) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({
      sucesso: false,
      mensagem: 'Erro interno do servidor',
      erro: error.message
    }));
  }
}

function rotear(method, urlParts, res, body) {
  // GET /livros - Obter todos os livros
  if (method === 'GET' && urlParts[0] === 'livros' && urlParts.length === 1) {
    livrosController.obterTodosLivros({}, res);
    return;
  }

  // GET /livros/:id - Obter livro por ID
  if (method === 'GET' && urlParts[0] === 'livros' && urlParts.length === 2) {
    const id = urlParts[1];
    livrosController.obterLivroPorId({}, res, id);
    return;
  }

  // POST /livros - Criar novo livro
  if (method === 'POST' && urlParts[0] === 'livros' && urlParts.length === 1) {
    livrosController.criarLivro({}, res, body);
    return;
  }

  // PUT /livros/:id - Atualizar livro
  if (method === 'PUT' && urlParts[0] === 'livros' && urlParts.length === 2) {
    const id = urlParts[1];
    livrosController.atualizarLivro({}, res, id, body);
    return;
  }

  // DELETE /livros/:id - Deletar livro
  if (method === 'DELETE' && urlParts[0] === 'livros' && urlParts.length === 2) {
    const id = urlParts[1];
    livrosController.deletarLivro({}, res, id);
    return;
  }

  // Rota não encontrada
  res.statusCode = 404;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify({
    sucesso: false,
    mensagem: 'Rota não encontrada',
    url: `/${urlParts.join('/')}`,
    method: method
  }));
}

module.exports = router;
