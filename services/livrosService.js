const fs = require('fs');
const path = require('path');

const caminhoArquivo = path.join(__dirname, '../livros.json');

// Função auxiliar para ler o arquivo JSON
function lerLivros() {
  try {
    if (!fs.existsSync(caminhoArquivo)) {
      fs.writeFileSync(caminhoArquivo, JSON.stringify([], null, 2));
      return [];
    }
    const dados = fs.readFileSync(caminhoArquivo, 'utf-8');
    return JSON.parse(dados) || [];
  } catch (error) {
    console.error('Erro ao ler livros:', error);
    return [];
  }
}

// Função auxiliar para escrever no arquivo JSON
function escreverLivros(livros) {
  try {
    fs.writeFileSync(caminhoArquivo, JSON.stringify(livros, null, 2));
    return true;
  } catch (error) {
    console.error('Erro ao escrever livros:', error);
    return false;
  }
}

// Obter todos os livros
function obterTodosLivros() {
  return lerLivros();
}

// Obter livro por ID
function obterLivroPorId(id) {
  const livros = lerLivros();
  return livros.find(livro => livro.id === String(id));
}

// Criar novo livro
function criarLivro(livro) {
  const livros = lerLivros();

  if (!livro.nome || livro.nome.trim() === '') {
    throw new Error('Nome do livro é obrigatório');
  }

  // Gerar ID único
  const novoId = livros.length > 0
    ? String(Math.max(...livros.map(l => parseInt(l.id) || 0)) + 1)
    : '1';

  const novoLivro = {
    id: novoId,
    nome: livro.nome.trim(),
    autor: livro.autor ? livro.autor.trim() : 'Desconhecido',
    ano: livro.ano || new Date().getFullYear(),
    genero: livro.genero ? livro.genero.trim() : 'Não especificado',
    dataCriacao: new Date().toISOString()
  };

  livros.push(novoLivro);

  if (escreverLivros(livros)) {
    return novoLivro;
  } else {
    throw new Error('Erro ao salvar livro');
  }
}

// Atualizar livro
function atualizarLivro(id, dadosAtualizacao) {
  const livros = lerLivros();
  const indice = livros.findIndex(livro => livro.id === String(id));

  if (indice === -1) {
    throw new Error('Livro não encontrado');
  }

  if (dadosAtualizacao.nome && dadosAtualizacao.nome.trim() === '') {
    throw new Error('Nome do livro não pode estar vazio');
  }

  livros[indice] = {
    ...livros[indice],
    nome: dadosAtualizacao.nome ? dadosAtualizacao.nome.trim() : livros[indice].nome,
    autor: dadosAtualizacao.autor ? dadosAtualizacao.autor.trim() : livros[indice].autor,
    ano: dadosAtualizacao.ano || livros[indice].ano,
    genero: dadosAtualizacao.genero ? dadosAtualizacao.genero.trim() : livros[indice].genero,
    dataAtualizacao: new Date().toISOString()
  };

  if (escreverLivros(livros)) {
    return livros[indice];
  } else {
    throw new Error('Erro ao atualizar livro');
  }
}

// Deletar livro
function deletarLivro(id) {
  const livros = lerLivros();
  const indice = livros.findIndex(livro => livro.id === String(id));

  if (indice === -1) {
    throw new Error('Livro não encontrado');
  }

  const livroRemovido = livros.splice(indice, 1);

  if (escreverLivros(livros)) {
    return livroRemovido[0];
  } else {
    throw new Error('Erro ao deletar livro');
  }
}

module.exports = {
  obterTodosLivros,
  obterLivroPorId,
  criarLivro,
  atualizarLivro,
  deletarLivro
};
