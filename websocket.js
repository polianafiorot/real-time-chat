const WebSocket = require('ws');
const { getMessages, saveMessage } = require('./storage');

function setupWebSocket(server) {

    const wss = new WebSocket.Server({
        server,
        maxPayload: 16384
    });

    wss.on('connection', (ws) => {

        console.log('Novo usuário conectado');

        // Enviar o histórico ao novo usuário
        ws.send(JSON.stringify({
            type: 'history',
            messages: getMessages()
        }));

        // Receber uma nova mensagem
        ws.on('message', (data) => {

            try {

                const received = JSON.parse(data.toString());

                // Validar os dados recebidos
                if (
                    !received ||
                    typeof received.username !== 'string' ||
                    typeof received.message !== 'string'
                ) {
                    return;
                }

                const username = received.username.trim();
                const text = received.message.trim();

                if (
                    !username || !text ||
                    username.length > 50 ||
                    text.length > 2000
                ) {
                    return;
                }

                // Criar o objeto da mensagem
                const message = {
                    username: username,
                    message: text,
                    timestamp: new Date().toISOString()
                };

                // Salvar a mensagem no arquivo JSON
                saveMessage(message);

                console.log('Mensagem salva:', message);

                // Enviar para todos os usuários conectados
                wss.clients.forEach((client) => {

                    if (client.readyState === WebSocket.OPEN) {

                        client.send(JSON.stringify({
                            type: 'message',
                            data: message
                        }));

                    }

                });

            } catch (error) {
                console.error('Erro ao processar mensagem:', error);
            }

        });

        ws.on('close', () => {
            console.log('Usuário desconectado');
        });

        ws.on('error', (error) => {
            console.error('Erro WebSocket:', error);
        });

    });

}

module.exports = setupWebSocket;