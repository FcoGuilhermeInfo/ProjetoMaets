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
let currentUser = {
    id: 1,
    name: 'Usuário',
    avatar: 'assets/default-avatar.png',
    status: 'online'
};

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
}

// Função para enviar mensagem
function sendMessage() {
    const content = messageInput.value.trim();
    if (content) {
        const message = {
            author: currentUser.name,
            content: content
        };
        
        addMessage(message);
        messageInput.value = '';
        
        // Simulação de resposta de um amigo
        setTimeout(() => {
            // Usar o nome do primeiro amigo da lista mockada
            const friendName = mockFriends.length > 0 ? mockFriends[0].name : 'Amigo';
            const friendResponse = {
                author: friendName,
                content: 'Entendi!' // Resposta simples simulando um amigo
            };
            addMessage(friendResponse);
        }, 1500); // Responde após 1.5 segundos
        
        // Aqui você pode adicionar a lógica para enviar a mensagem para o servidor
        // socket.emit('message', message);
    }
}

// Event listeners
sendButton.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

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

// Exemplo de dados (substitua por dados reais do seu backend)
const mockFriends = [
    { id: 2, name: 'Murillo', avatar: 'imagens/murillo.png', status: 'online' },
    { id: 3, name: 'KevenPrikitototo', avatar: 'imagens/keven.png', status: 'offline' }
];

const mockActiveUsers = [
    { id: 4, name: 'Usuário 1', avatar: 'imagens/default-avatar.png' },
    { id: 5, name: 'Usuário 2', avatar: 'imagens/default-avatar.png' }
];

// Inicialização
mockFriends.forEach(addFriend);
mockActiveUsers.forEach(addActiveUser);

// Busca de amigos
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const friends = document.querySelectorAll('.friend');
    
    friends.forEach(friend => {
        const name = friend.querySelector('.friend-name').textContent.toLowerCase();
        friend.style.display = name.includes(searchTerm) ? 'flex' : 'none';
    });
});

// Simulação de recebimento de mensagem
setTimeout(() => {
    addMessage({
        author: 'Amigo 1',
        content: 'Olá! Como vai?'
    });
}, 1000);

// Funcionalidade de toggle para a barra lateral direita
toggleRightSidebarButton.addEventListener('click', () => {
    rightSidebar.classList.toggle('hidden');
    chatContainer.classList.toggle('sidebar-right-hidden');
    toggleIcon.classList.toggle('rotated');
}); 