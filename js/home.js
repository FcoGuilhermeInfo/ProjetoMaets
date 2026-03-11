document.addEventListener('DOMContentLoaded', () => {
    // Elementos do DOM
    const headerAvatar = document.getElementById('header-avatar');
    const username = document.querySelector('.username');
    const balance = document.querySelector('.balance');

    // Função para atualizar a interface com os dados do usuário
    function updateUI(userData) {
        // Atualizar informações do usuário no header
        if (headerAvatar) headerAvatar.src = userData.avatar;
        if (username) username.textContent = userData.fullName;
        if (balance) balance.textContent = userData.balance;
    }

    // Carregar dados iniciais
    const userData = UserData.getAll();
    updateUI(userData);

    // Adicionar listener para atualizações em tempo real
    UserData.addListener(updateUI);

    // Manipular o banner de jogos em destaque
    const bannerItems = document.querySelectorAll('.featured-banner-item');
    let currentBanner = 0;

    function showBanner(index) {
        bannerItems.forEach(item => item.classList.remove('active'));
        bannerItems[index].classList.add('active');
    }

    function nextBanner() {
        currentBanner = (currentBanner + 1) % bannerItems.length;
        showBanner(currentBanner);
    }

    // Trocar banner automaticamente a cada 5 segundos
    setInterval(nextBanner, 5000);

    // Manipular botões "Saiba Mais"
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Aqui você pode adicionar a lógica para mostrar mais informações sobre o jogo
            console.log('Botão Saiba Mais clicado');
        });
    });
}); 