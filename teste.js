// na raiz teste.json projeto em node

const fs = require('fs');
console.log(fs.readFileSync('livros.json', 'utf-8'));
