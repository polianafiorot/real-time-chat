const fs = require('fs');
const path = require('path');

// Definir o caminho do arquivo JSON
const filePath = path.join(__dirname, 'data', 'messages.json');

// Criar a pasta e o arquivo caso não existam
fs.mkdirSync(path.dirname(filePath), { recursive: true });

if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, '[]', 'utf8');
}

// Ler as mensagens armazenadas
function getMessages() {
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
}

// Salvar uma nova mensagem
function saveMessage(message) {
    const messages = getMessages();

    messages.push(message);

    fs.writeFileSync(
        filePath,
        JSON.stringify(messages, null, 2),
        'utf8'
    );
}

// Exportar as funções
module.exports = {
    getMessages,
    saveMessage
};