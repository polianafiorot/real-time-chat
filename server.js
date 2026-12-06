const express = require('express');
const http = require('http');
const path = require('path');
const setupWebSocket = require('./websocket');

// Inicializar o Express
const app = express();

// Criar o servidor HTTP
const server = http.createServer(app);

// Definir a porta do servidor
const PORT = 3000;

// Disponibilizar os arquivos da pasta public
app.use(express.static(path.join(__dirname, 'public')));

// Inicializar o WebSocket
setupWebSocket(server);

// Iniciar o servidor
server.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});