// Função para atualizar o avatar em todos os lugares necessários
function updateAvatar(avatarUrl) {
    // Atualizar no localStorage
    const userData = JSON.parse(localStorage.getItem('userData')) || {};
    userData.avatar = avatarUrl;
    localStorage.setItem('userData', JSON.stringify(userData));

    // Atualizar todos os avatares na página
    const headerAvatar = document.getElementById('header-avatar');
    const profileAvatar = document.getElementById('profile-avatar');
    const userAvatar = document.querySelector('.user-avatar img');

    if (headerAvatar) headerAvatar.src = avatarUrl;
    if (profileAvatar) profileAvatar.src = avatarUrl;
    if (userAvatar) userAvatar.src = avatarUrl;
}

// Função para carregar o avatar ao iniciar qualquer página
function loadAvatar() {
    const userData = JSON.parse(localStorage.getItem('userData')) || {};
    if (userData.avatar) {
        updateAvatar(userData.avatar);
    }
}

// Carregar avatar quando a página carregar
document.addEventListener('DOMContentLoaded', loadAvatar);

// Exportar funções para uso em outros arquivos
window.avatarSync = {
    updateAvatar,
    loadAvatar
}; 