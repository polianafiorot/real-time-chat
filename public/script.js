// Selecionar os elementos da interface
const usernameInput = document.getElementById('username');
const messageInput = document.getElementById('message');
const messagesContainer = document.getElementById('messages');
const chatForm = document.getElementById('chat-form');
const statusElement = document.getElementById('status');
const sendButton = document.getElementById('send-button');

// Recuperar o nome do usuário nesta aba
usernameInput.value = sessionStorage.getItem('username') || '';

// Desabilitar o botão até estabelecer a conexão
sendButton.disabled = true;

// Definir o protocolo WebSocket
const protocol = window.location.protocol === 'https:'
    ? 'wss:'
    : 'ws:';

// Conectar ao servidor WebSocket
const socket = new WebSocket(
    `${protocol}//${window.location.host}`
);

// Atualizar o status quando conectar
socket.addEventListener('open', () => {

    statusElement.textContent = '● Conectado';
    statusElement.className = 'connected';

    sendButton.disabled = false;

    console.log('Conectado ao servidor WebSocket');

});

// Atualizar o status quando desconectar
socket.addEventListener('close', () => {

    statusElement.textContent = '● Desconectado';
    statusElement.className = 'disconnected';

    sendButton.disabled = true;

});

// Tratar erros de conexão
socket.addEventListener('error', () => {

    statusElement.textContent = 'Erro de conexão';
    statusElement.className = 'disconnected';

    sendButton.disabled = true;

});

// Receber mensagens do servidor
socket.addEventListener('message', (event) => {

    try {

        const response = JSON.parse(event.data);

        // Recuperar o histórico de mensagens
        if (response.type === 'history') {

            messagesContainer.textContent = '';

            response.messages.forEach((message) => {
                displayMessage(message);
            });

        }

        // Exibir uma nova mensagem
        if (response.type === 'message') {

            displayMessage(response.data);

        }

    } catch (error) {

        console.error('Erro ao receber mensagem:', error);

    }

});

// Enviar uma mensagem
chatForm.addEventListener('submit', (event) => {

    event.preventDefault();

    const username = usernameInput.value.trim();
    const message = messageInput.value.trim();

    // Validar o nome e a mensagem
    if (!username || !message) {

        alert('Preencha seu nome e sua mensagem.');
        return;

    }

    // Verificar se o WebSocket está conectado
    if (socket.readyState !== WebSocket.OPEN) {

        alert('O servidor está desconectado.');
        return;

    }

    // Armazenar o nome do usuário nesta aba
    sessionStorage.setItem('username', username);

    // Criar o objeto da mensagem
    const data = {
        username: username,
        message: message
    };

    // Enviar a mensagem ao servidor
    socket.send(JSON.stringify(data));

    // Limpar o campo de mensagem
    messageInput.value = '';

    messageInput.focus();

});

// Exibir mensagens na interface
function displayMessage(data) {

    const messageDiv = document.createElement('div');

    messageDiv.classList.add('message');
    messageDiv.dataset.username = data.username;

    // Identificar mensagens do próprio usuário
    if (data.username === usernameInput.value.trim()) {

        messageDiv.classList.add('own');

    }

    // Criar o nome do remetente
    const usernameDiv = document.createElement('div');

    usernameDiv.classList.add('username');
    usernameDiv.textContent = data.username;

    // Criar o conteúdo da mensagem
    const textDiv = document.createElement('div');

    textDiv.classList.add('text');
    textDiv.textContent = data.message;

    // Formatar o horário da mensagem
    const timestampDiv = document.createElement('div');

    timestampDiv.classList.add('timestamp');

    timestampDiv.textContent = new Date(
        data.timestamp
    ).toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
    });

    // Adicionar os elementos à mensagem
    messageDiv.appendChild(usernameDiv);
    messageDiv.appendChild(textDiv);
    messageDiv.appendChild(timestampDiv);

    // Adicionar a mensagem ao chat
    messagesContainer.appendChild(messageDiv);

    // Rolar automaticamente até a última mensagem
    messagesContainer.scrollTop =
        messagesContainer.scrollHeight;

}

// Atualizar a identificação visual ao alterar o nome
usernameInput.addEventListener('input', () => {

    const username = usernameInput.value.trim();

    sessionStorage.setItem('username', username);

    document.querySelectorAll('.message').forEach((item) => {

        item.classList.toggle(
            'own',
            item.dataset.username === username
        );

    });

});