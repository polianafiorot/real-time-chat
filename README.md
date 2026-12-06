# Real Time Chat

## Sobre o projeto

Este projeto foi desenvolvido como atividade acadêmica do curso de Análise e Desenvolvimento de Sistemas.

A aplicação consiste em um sistema de chat em tempo real desenvolvido utilizando Node.js e WebSockets, permitindo que múltiplos usuários se conectem simultaneamente e troquem mensagens instantaneamente.

O sistema possui um servidor HTTP responsável por disponibilizar a interface web, um módulo para gerenciamento das conexões WebSocket e um sistema de armazenamento persistente de mensagens em um arquivo JSON.

## Objetivo

O objetivo deste projeto é aplicar os conhecimentos de desenvolvimento web, programação JavaScript, comunicação em tempo real e persistência de dados, desenvolvendo uma aplicação funcional de chat.

## Tecnologias utilizadas

- Node.js
- Express
- WebSocket (ws)
- HTML5
- CSS3
- JavaScript
- JSON
- Git
- GitHub

## Funcionalidades

- Conexão simultânea de múltiplos usuários.
- Envio e recebimento de mensagens em tempo real.
- Identificação dos usuários por nome.
- Exibição do horário das mensagens.
- Indicador de status da conexão.
- Diferenciação visual entre mensagens enviadas e recebidas.
- Armazenamento persistente das mensagens em JSON.
- Recuperação do histórico de conversas.
- Validação das mensagens recebidas.
- Interface responsiva para computadores e dispositivos móveis.

## Estrutura do projeto

```text
real-time-chat/
│
├── data/
│   └── messages.json
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── websocket.js
├── storage.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

- Node.js (versão LTS)
- NPM
- Git (opcional, para clonar o repositório)
- Um navegador web

## Instalação

1. Baixe ou clone este repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Abra o terminal.
4. Execute o comando abaixo para instalar as dependências:

```bash
npm install
```

Caso o PowerShell do Windows bloqueie a execução do npm, utilize:

```bash
npm.cmd install
```

## Como executar a aplicação

No terminal, execute:

```bash
node server.js
```

Após iniciar o servidor, será exibida a mensagem:

```text
Servidor rodando em http://localhost:3000
```

Abra o navegador e acesse:

http://localhost:3000

## Como utilizar o chat

1. Acesse a aplicação pelo navegador.
2. Digite seu nome no campo de identificação.
3. Digite uma mensagem.
4. Clique no botão Enviar.
5. Abra outra janela do navegador para simular um segundo usuário.
6. Utilize um nome diferente e envie novas mensagens.

As mensagens serão distribuídas instantaneamente para todos os usuários conectados.

## Funcionamento da aplicação

O servidor HTTP disponibiliza os arquivos da interface web utilizando Express.

O módulo WebSocket estabelece uma conexão persistente entre os clientes e o servidor, permitindo a comunicação bidirecional em tempo real.

Quando um usuário envia uma mensagem, o servidor recebe, valida e armazena os dados no arquivo JSON. Em seguida, a mensagem é distribuída para todos os usuários conectados.

## Armazenamento de mensagens

As mensagens são armazenadas no arquivo:

```text
data/messages.json
```

Cada mensagem contém o nome do usuário, o conteúdo da mensagem e a data e hora do envio.

Exemplo:

```json
[
  {
    "username": "Usuario1",
    "message": "Olá, tudo bem?",
    "timestamp": "2026-12-06T14:30:00.000Z"
  }
]
```

O histórico permanece disponível mesmo após o servidor ser reiniciado.

Caso o arquivo JSON não exista, ele será criado automaticamente pelo sistema.

## Testes da aplicação

Para verificar o funcionamento do sistema:

- Abra duas janelas do navegador.
- Utilize nomes de usuários diferentes.
- Envie mensagens entre as duas janelas.
- Verifique o armazenamento no arquivo JSON.
- Reinicie o servidor.
- Atualize as páginas e confirme a recuperação do histórico.

## Limitações

Este projeto possui finalidade acadêmica e utiliza armazenamento local em JSON.

A aplicação não possui autenticação por senha, criptografia de ponta a ponta ou banco de dados externo.

## Possíveis melhorias futuras

- Cadastro e autenticação de usuários.
- Criação de salas de conversa.
- Envio de imagens e arquivos.
- Implementação de banco de dados.
- Contador de usuários conectados.
- Reconexão automática.
- Publicação da aplicação em um servidor online.

## Conclusão

O desenvolvimento deste projeto permitiu aplicar conceitos de programação web, comunicação cliente-servidor, WebSockets e persistência de dados.

A aplicação foi desenvolvida para atender aos requisitos de um sistema de chat em tempo real, proporcionando uma interface simples e funcional para a comunicação entre múltiplos usuários.

## Autora

Poliana Fiorot Dallapicula RGM 343 5527

Curso: Análise e Desenvolvimento de Sistemas

Atividade Desenvolvimento Voltado à Web III

06-12-2026
