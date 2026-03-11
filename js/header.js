document.addEventListener('DOMContentLoaded', function() {
    const userMenu = document.querySelector('.user-menu');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    let hideTimeout;

    // Função para mostrar o menu
    function showMenu() {
        clearTimeout(hideTimeout);
        dropdownMenu.style.display = 'block';
    }

    // Função para esconder o menu com delay
    function hideMenu() {
        hideTimeout = setTimeout(() => {
            dropdownMenu.style.display = 'none';
        }, 200); // 200ms de delay antes de esconder
    }

    // Eventos para o menu
    userMenu.addEventListener('mouseenter', showMenu);
    userMenu.addEventListener('mouseleave', hideMenu);

    // Previne que o menu feche ao passar o mouse sobre ele
    dropdownMenu.addEventListener('mouseenter', showMenu);
    dropdownMenu.addEventListener('mouseleave', hideMenu);

    // Fecha o menu ao clicar fora dele
    document.addEventListener('click', function(e) {
        if (!userMenu.contains(e.target)) {
            dropdownMenu.style.display = 'none';
        }
    });
}); 