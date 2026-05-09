# 📚 CRUD de Livros Favoritos - Backend Node.js

Um CRUD completo para gerenciar livros favoritos desenvolvido em Node.js com persistência em arquivo JSON.

## 🚀 Quickstart

### 1. Iniciar o Servidor

```bash
# Opção 1: Com o arquivo servidor.js (recomendado)
node servidor.js

# Opção 2: Com o arquivo teste.js
node teste.js
```

O servidor irá iniciar em `http://localhost:3000`

### 2. Testar os Endpoints

**Listar todos os livros:**
```bash
curl http://localhost:3000/livros
```

**Obter um livro específico:**
```bash
curl http://localhost:3000/livros/1
```

**Criar um novo livro:**
```bash
curl -X POST http://localhost:3000/livros \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Clean Code",
    "autor": "Robert C. Martin",
    "ano": 2008,
    "genero": "Programação"
  }'
```

**Atualizar um livro:**
```bash
curl -X PUT http://localhost:3000/livros/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "O Senhor dos Anéis - Versão Deluxe",
    "genero": "Fantasia Épica"
  }'
```

**Deletar um livro:**
```bash
curl -X DELETE http://localhost:3000/livros/1
```

## 📁 Estrutura do Projeto

```
ProjetoNode/
├── servidor.js                    # Arquivo principal do servidor
├── teste.js                       # Script de teste
├── package.json                   # Dependências e scripts
├── livros.json                    # Base de dados
├── API_DOCUMENTACAO.md           # Documentação completa da API
├── README.md                      # Este arquivo
├── routers/
│   └── router.js                 # Roteamento das requisições
├── controllers/
│   └── livrosController.js       # Lógica das requisições HTTP
└── services/
    └── livrosService.js          # Lógica de negócio
```

## 📋 Endpoints da API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/livros` | Listar todos os livros |
| GET | `/livros/:id` | Obter um livro por ID |
| POST | `/livros` | Criar um novo livro |
| PUT | `/livros/:id` | Atualizar um livro |
| DELETE | `/livros/:id` | Deletar um livro |

## 📝 Estrutura de um Livro

```json
{
  "id": "1",
  "nome": "O Senhor dos Anéis",
  "autor": "J.R.R. Tolkien",
  "ano": 1954,
  "genero": "Fantasia",
  "dataCriacao": "2026-05-08T10:00:00.000Z",
  "dataAtualizacao": "2026-05-08T15:00:00.000Z"
}
```

## 🛠️ Tecnologias Utilizadas

- **Node.js** - Ambiente de execução JavaScript
- **HTTP Module** - Servidor web nativo do Node.js
- **JSON** - Armazenamento de dados
- **File System (fs)** - Leitura e escrita de arquivos

## ✨ Funcionalidades

- ✅ Criar livros com validação
- ✅ Listar todos ou um livro específico
- ✅ Atualizar informações dos livros
- ✅ Deletar livros
- ✅ Persistência de dados em JSON
- ✅ Geração automática de IDs
- ✅ Registro de datas de criação/atualização
- ✅ Tratamento de erros com respostas descritivas
- ✅ Suporte a CORS
- ✅ Validação de campos obrigatórios

## 💻 Exemplos de Uso

### JavaScript/Fetch API

```javascript
// Listar todos os livros
fetch('http://localhost:3000/livros')
  .then(res => res.json())
  .then(data => console.log(data.dados));

// Criar novo livro
fetch('http://localhost:3000/livros', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    nome: 'Dune',
    autor: 'Frank Herbert',
    ano: 1965,
    genero: 'Ficção Científica'
  })
})
  .then(res => res.json())
  .then(data => console.log(data.dados));

// Atualizar livro
fetch('http://localhost:3000/livros/1', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    genero: 'Fantasia Épica'
  })
})
  .then(res => res.json())
  .then(data => console.log(data.dados));

// Deletar livro
fetch('http://localhost:3000/livros/1', {
  method: 'DELETE'
})
  .then(res => res.json())
  .then(data => console.log('Livro deletado:', data.dados));
```

### Python/Requests

```python
import requests
import json

url = 'http://localhost:3000'

# Listar todos
response = requests.get(f'{url}/livros')
print(response.json())

# Criar
data = {
    'nome': 'O Pequeno Príncipe',
    'autor': 'Antoine de Saint-Exupéry',
    'ano': 1943,
    'genero': 'Infantil'
}
response = requests.post(f'{url}/livros', json=data)
print(response.json())

# Atualizar
data = {'genero': 'Infantil/Filosofia'}
response = requests.put(f'{url}/livros/1', json=data)
print(response.json())

# Deletar
response = requests.delete(f'{url}/livros/1')
print(response.json())
```

## 🔍 Códigos de Resposta HTTP

| Código | Situação |
|--------|----------|
| 200 | Sucesso (GET, PUT, DELETE) |
| 201 | Criado com sucesso (POST) |
| 400 | Requisição inválida ou erro de validação |
| 404 | Livro não encontrado |
| 500 | Erro interno do servidor |

## 🚨 Tratamento de Erros

Todas as respostas seguem o padrão:

```json
{
  "sucesso": true/false,
  "mensagem": "Descrição da operação ou erro",
  "dados": {},
  "erro": "Descrição técnica do erro (se houver)"
}
```

## 📚 Documentação Completa

Veja [API_DOCUMENTACAO.md](API_DOCUMENTACAO.md) para a documentação detalhada de todos os endpoints.

## 💡 Próximas Melhorias

- Adicionar validação mais robusta
- Implementar autenticação
- Adicionar busca e filtros avançados
- Migrar para banco de dados
- Adicionar testes automatizados
- Implementar logging
- Adicionar paginação

## 📄 Licença

MIT

---

**Desenvolvido para fins educacionais** 📚
