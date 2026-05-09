const livrosService = require('../services/livrosService');

// GET - Obter todos os livros
function obterTodosLivros(req, res) {
  try {
    const livros = livrosService.obterTodosLivros();
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({
      sucesso: true,
      mensagem: 'Livros recuperados com sucesso',
      total: livros.length,
      dados: livros
    }));
  } catch (error) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({
      sucesso: false,
      mensagem: 'Erro ao recuperar livros',
      erro: error.message
    }));
  }
}

// GET - Obter livro por ID
function obterLivroPorId(req, res, id) {
  try {
    const livro = livrosService.obterLivroPorId(id);

    if (!livro) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({
        sucesso: false,
        mensagem: 'Livro não encontrado'
      }));
      return;
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({
      sucesso: true,
      mensagem: 'Livro recuperado com sucesso',
      dados: livro
    }));
  } catch (error) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({
      sucesso: false,
      mensagem: 'Erro ao recuperar livro',
      erro: error.message
    }));
  }
}

// POST - Criar novo livro
function criarLivro(req, res, body) {
  try {
    const novoLivro = livrosService.criarLivro(body);
    res.statusCode = 201;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({
      sucesso: true,
      mensagem: 'Livro criado com sucesso',
      dados: novoLivro
    }));
  } catch (error) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({
      sucesso: false,
      mensagem: 'Erro ao criar livro',
      erro: error.message
    }));
  }
}

// PUT - Atualizar livro
function atualizarLivro(req, res, id, body) {
  try {
    const livroAtualizado = livrosService.atualizarLivro(id, body);
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({
      sucesso: true,
      mensagem: 'Livro atualizado com sucesso',
      dados: livroAtualizado
    }));
  } catch (error) {
    res.statusCode = error.message === 'Livro não encontrado' ? 404 : 400;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({
      sucesso: false,
      mensagem: error.message === 'Livro não encontrado'
        ? 'Livro não encontrado'
        : 'Erro ao atualizar livro',
      erro: error.message
    }));
  }
}

// DELETE - Deletar livro
function deletarLivro(req, res, id) {
  try {
    const livroRemovido = livrosService.deletarLivro(id);
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({
      sucesso: true,
      mensagem: 'Livro deletado com sucesso',
      dados: livroRemovido
    }));
  } catch (error) {
    res.statusCode = error.message === 'Livro não encontrado' ? 404 : 400;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({
      sucesso: false,
      mensagem: error.message === 'Livro não encontrado'
        ? 'Livro não encontrado'
        : 'Erro ao deletar livro',
      erro: error.message
    }));
  }
}

module.exports = {
  obterTodosLivros,
  obterLivroPorId,
  criarLivro,
  atualizarLivro,
  deletarLivro
};
