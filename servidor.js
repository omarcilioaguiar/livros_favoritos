const http = require('http');
const router = require('./routers/router');

// Criar servidor HTTP
const server = http.createServer((req, res) => {
  // Configurar CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Responder a requisições OPTIONS (preflight)
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Rotear requisições
  router(req, res);
});

// Porta do servidor
const PORT = 3000;

// Iniciar servidor
server.listen(PORT, () => {
  console.log(`✓ Servidor iniciado em http://localhost:${PORT}`);
  console.log(`✓ Endpoints disponíveis:`);
  console.log(`  GET    http://localhost:${PORT}/livros`);
  console.log(`  GET    http://localhost:${PORT}/livros/:id`);
  console.log(`  POST   http://localhost:${PORT}/livros`);
  console.log(`  PUT    http://localhost:${PORT}/livros/:id`);
  console.log(`  DELETE http://localhost:${PORT}/livros/:id`);
});
