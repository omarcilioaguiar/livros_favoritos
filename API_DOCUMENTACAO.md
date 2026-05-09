# CRUD de Livros Favoritos - Documentação da API

## Estrutura do Projeto
```
ProjetoNode/
├── livros.json          (Base de dados em JSON)
├── routers/
│   └── router.js        (Rotas da API)
├── controllers/
│   └── livrosController.js  (Lógica de requisições)
├── services/
│   └── livrosService.js     (Lógica de negócio)
└── teste.js
```

## Endpoints da API

### 1. GET /livros
Retorna todos os livros favoritos cadastrados.

**Exemplo de requisição:**
```bash
curl http://localhost:3000/livros
```

**Resposta (200 OK):**
```json
{
  "sucesso": true,
  "mensagem": "Livros recuperados com sucesso",
  "total": 2,
  "dados": [
    {
      "id": "1",
      "nome": "O Senhor dos Anéis",
      "autor": "J.R.R. Tolkien",
      "ano": 1954,
      "genero": "Fantasia",
      "dataCriacao": "2026-05-08T10:00:00.000Z"
    },
    {
      "id": "2",
      "nome": "O Hobbit",
      "autor": "J.R.R. Tolkien",
      "ano": 1937,
      "genero": "Fantasia",
      "dataCriacao": "2026-05-08T10:05:00.000Z"
    }
  ]
}
```

---

### 2. GET /livros/:id
Retorna um livro específico pelo ID.

**Exemplo de requisição:**
```bash
curl http://localhost:3000/livros/1
```

**Resposta (200 OK):**
```json
{
  "sucesso": true,
  "mensagem": "Livro recuperado com sucesso",
  "dados": {
    "id": "1",
    "nome": "O Senhor dos Anéis",
    "autor": "J.R.R. Tolkien",
    "ano": 1954,
    "genero": "Fantasia",
    "dataCriacao": "2026-05-08T10:00:00.000Z"
  }
}
```

**Resposta (404 Not Found):**
```json
{
  "sucesso": false,
  "mensagem": "Livro não encontrado"
}
```

---

### 3. POST /livros
Cria um novo livro favorito.

**Exemplo de requisição:**
```bash
curl -X POST http://localhost:3000/livros \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "1984",
    "autor": "George Orwell",
    "ano": 1949,
    "genero": "Ficção Científica"
  }'
```

**Campos obrigatórios:**
- `nome` (string) - Nome do livro

**Campos opcionais:**
- `autor` (string) - Padrão: "Desconhecido"
- `ano` (number) - Padrão: Ano atual
- `genero` (string) - Padrão: "Não especificado"

**Resposta (201 Created):**
```json
{
  "sucesso": true,
  "mensagem": "Livro criado com sucesso",
  "dados": {
    "id": "3",
    "nome": "1984",
    "autor": "George Orwell",
    "ano": 1949,
    "genero": "Ficção Científica",
    "dataCriacao": "2026-05-08T10:10:00.000Z"
  }
}
```

**Resposta (400 Bad Request):**
```json
{
  "sucesso": false,
  "mensagem": "Erro ao criar livro",
  "erro": "Nome do livro é obrigatório"
}
```

---

### 4. PUT /livros/:id
Atualiza um livro existente.

**Exemplo de requisição:**
```bash
curl -X PUT http://localhost:3000/livros/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "O Senhor dos Anéis - Edição Revisada",
    "genero": "Fantasia Épica"
  }'
```

**Campos que podem ser atualizados:**
- `nome` (string)
- `autor` (string)
- `ano` (number)
- `genero` (string)

**Resposta (200 OK):**
```json
{
  "sucesso": true,
  "mensagem": "Livro atualizado com sucesso",
  "dados": {
    "id": "1",
    "nome": "O Senhor dos Anéis - Edição Revisada",
    "autor": "J.R.R. Tolkien",
    "ano": 1954,
    "genero": "Fantasia Épica",
    "dataCriacao": "2026-05-08T10:00:00.000Z",
    "dataAtualizacao": "2026-05-08T10:15:00.000Z"
  }
}
```

**Resposta (404 Not Found):**
```json
{
  "sucesso": false,
  "mensagem": "Livro não encontrado",
  "erro": "Livro não encontrado"
}
```

---

### 5. DELETE /livros/:id
Deleta um livro da lista de favoritos.

**Exemplo de requisição:**
```bash
curl -X DELETE http://localhost:3000/livros/1
```

**Resposta (200 OK):**
```json
{
  "sucesso": true,
  "mensagem": "Livro deletado com sucesso",
  "dados": {
    "id": "1",
    "nome": "O Senhor dos Anéis",
    "autor": "J.R.R. Tolkien",
    "ano": 1954,
    "genero": "Fantasia",
    "dataCriacao": "2026-05-08T10:00:00.000Z"
  }
}
```

**Resposta (404 Not Found):**
```json
{
  "sucesso": false,
  "mensagem": "Livro não encontrado",
  "erro": "Livro não encontrado"
}
```

---

## Estrutura do arquivo livros.json

```json
[
  {
    "id": "1",
    "nome": "O Senhor dos Anéis",
    "autor": "J.R.R. Tolkien",
    "ano": 1954,
    "genero": "Fantasia",
    "dataCriacao": "2026-05-08T10:00:00.000Z"
  },
  {
    "id": "2",
    "nome": "O Hobbit",
    "autor": "J.R.R. Tolkien",
    "ano": 1937,
    "genero": "Fantasia",
    "dataCriacao": "2026-05-08T10:05:00.000Z"
  }
]
```

---

## Códigos de Status HTTP

| Código | Significado |
|--------|------------|
| 200 | Sucesso na operação GET, PUT ou DELETE |
| 201 | Sucesso ao criar novo livro (POST) |
| 400 | Erro de validação ou JSON inválido |
| 404 | Livro não encontrado |
| 500 | Erro interno do servidor |

---

## Como Testar

### Usando cURL
```bash
# Listar todos
curl http://localhost:3000/livros

# Obter por ID
curl http://localhost:3000/livros/1

# Criar novo
curl -X POST http://localhost:3000/livros -H "Content-Type: application/json" -d '{"nome":"Novo Livro"}'

# Atualizar
curl -X PUT http://localhost:3000/livros/1 -H "Content-Type: application/json" -d '{"nome":"Nome Atualizado"}'

# Deletar
curl -X DELETE http://localhost:3000/livros/1
```

### Usando Postman ou Insomnia
1. Configure a URL base: `http://localhost:3000`
2. Crie requisições para cada endpoint
3. Use os exemplos acima como referência

---

## Funcionalidades

✅ **Criar** - Adicionar novos livros com validação
✅ **Listar** - Obter todos os livros ou um específico
✅ **Atualizar** - Modificar dados dos livros existentes
✅ **Deletar** - Remover livros da lista
✅ **Persistência** - Dados salvos em arquivo JSON
✅ **Validação** - Validação de campos obrigatórios
✅ **IDs Únicos** - Geração automática de IDs
✅ **Timestamps** - Registro de datas de criação e atualização
