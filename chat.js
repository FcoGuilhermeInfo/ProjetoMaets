// Elementos do DOM
const messageInput = document.querySelector('.message-input textarea');
const sendButton = document.querySelector('.send-button');
const messagesContainer = document.querySelector('.messages-container');
const friendsList = document.querySelector('.friends');
const searchInput = document.querySelector('.search-friends input');
const usersList = document.querySelector('.users-list');
const rightSidebar = document.querySelector('.right-sidebar');
const toggleRightSidebarButton = document.getElementById('toggle-right-sidebar');
const chatContainer = document.querySelector('.chat-container');
const toggleIcon = document.querySelector('#toggle-right-sidebar .toggle-icon');

// Estado do chat
let currentUser = UserData.getAll();
let chatData = {
    messages: [],
    friends: [
        { id: 2, name: 'Murillo', avatar: 'imagens/murillo.png', status: 'online' },
        { id: 3, name: 'KevenPrikitototo', avatar: 'imagens/keven.png', status: 'offline' }
    ],
    activeUsers: [
        { id: 4, name: 'Usuário 1', avatar: 'imagens/default-avatar.png' },
        { id: 5, name: 'Usuário 2', avatar: 'imagens/default-avatar.png' }
    ]
};

// Carregar dados do chat do localStorage
function loadChatData() {
    const savedData = localStorage.getItem('userData');
    if (savedData) {
        try {
            const userData = JSON.parse(savedData);
            if (userData.chatData) {
                chatData = userData.chatData;
            }
        } catch (e) {
            console.error('Failed to load chat data:', e);
        }
    }
}

// Salvar dados do chat no localStorage
function saveChatData() {
    try {
        const userData = UserData.getAll();
        userData.chatData = chatData;
        localStorage.setItem('userData', JSON.stringify(userData));
    } catch (e) {
        console.error('Failed to save chat data:', e);
    }
}

// Função para adicionar uma mensagem ao chat
function addMessage(message) {
    const messageElement = document.createElement('div');
    messageElement.className = 'message';
    
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    
    messageElement.innerHTML = `
        <div class="message-header">
            <span class="message-author">${message.author}</span>
            <span class="message-time">${timeString}</span>
        </div>
        <div class="message-content">${message.content}</div>
    `;
    
    messagesContainer.appendChild(messageElement);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Adicionar mensagem ao chatData e salvar
    chatData.messages.push({
        ...message,
        timestamp: now.toISOString()
    });
    saveChatData();
}

// Função para enviar mensagem
function sendMessage() {
    const content = messageInput.value.trim();
    if (content) {
        const message = {
            author: currentUser.fullName,
            content: content
        };
        
        addMessage(message);
        messageInput.value = '';
        
        // Simulação de resposta de um amigo
        setTimeout(() => {
            const friendName = chatData.friends.length > 0 ? chatData.friends[0].name : 'Amigo';
            const friendResponse = {
                author: friendName,
                content: 'Entendi!'
            };
            addMessage(friendResponse);
        }, 1500);
    }
}

// Função para renderizar mensagens salvas
function renderSavedMessages() {
    messagesContainer.innerHTML = '';
    chatData.messages.forEach(message => {
        const messageElement = document.createElement('div');
        messageElement.className = 'message';
        
        const messageDate = new Date(message.timestamp);
        const timeString = messageDate.toLocaleTimeString();
        
        messageElement.innerHTML = `
            <div class="message-header">
                <span class="message-author">${message.author}</span>
                <span class="message-time">${timeString}</span>
            </div>
            <div class="message-content">${message.content}</div>
        `;
        
        messagesContainer.appendChild(messageElement);
    });
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Função para adicionar um amigo à lista
function addFriend(friend) {
    const friendElement = document.createElement('div');
    friendElement.className = 'friend';
    friendElement.innerHTML = `
        <img src="${friend.avatar}" alt="${friend.name}" class="avatar">
        <div class="friend-info">
            <span class="friend-name">${friend.name}</span>
            <span class="friend-status ${friend.status}">${friend.status}</span>
        </div>
    `;
    
    friendsList.appendChild(friendElement);
}

// Função para adicionar um usuário ativo
function addActiveUser(user) {
    const userElement = document.createElement('div');
    userElement.className = 'active-user';
    userElement.innerHTML = `
        <img src="${user.avatar}" alt="${user.name}" class="avatar">
        <span class="user-name">${user.name}</span>
    `;
    
    usersList.appendChild(userElement);
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    // Verificar se está logado
    if (!UserData.isLoggedIn()) {
        window.location.replace('login-subs.html');
        return;
    }

    // Carregar dados do chat
    loadChatData();

    // Renderizar mensagens salvas
    renderSavedMessages();

    // Renderizar amigos e usuários ativos
    chatData.friends.forEach(addFriend);
    chatData.activeUsers.forEach(addActiveUser);

    // Event listeners
    sendButton.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Busca de amigos
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const friends = document.querySelectorAll('.friend');
        
        friends.forEach(friend => {
            const name = friend.querySelector('.friend-name').textContent.toLowerCase();
            friend.style.display = name.includes(searchTerm) ? 'flex' : 'none';
        });
    });

    // Funcionalidade de toggle para a barra lateral direita
    toggleRightSidebarButton.addEventListener('click', () => {
        rightSidebar.classList.toggle('hidden');
        chatContainer.classList.toggle('sidebar-right-hidden');
        toggleIcon.classList.toggle('rotated');
    });
}); 