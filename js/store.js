document.addEventListener('DOMContentLoaded', () => {
    // Verificar se está logado
    if (!UserData.isLoggedIn()) {
        window.location.href = 'login-subs.html';
        return;
    }

    // Elementos do DOM
    const userMenu = document.querySelector('.user-menu');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    const headerAvatar = document.getElementById('header-avatar');
    const headerUsername = document.querySelector('.username');
    const headerBalance = document.querySelector('.balance');
    const searchInput = document.querySelector('.search-bar input');

    // Toggle do menu dropdown
    if (userMenu) {
        userMenu.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdownMenu.classList.toggle('active');
        });

        // Fechar menu ao clicar fora
        document.addEventListener('click', () => {
            dropdownMenu.classList.remove('active');
        });
    }

    // Atualizar informações do usuário
    function updateUserInfo() {
        const userData = UserData.getAll();
        if (headerAvatar) headerAvatar.src = userData.avatar;
        if (headerUsername) headerUsername.textContent = userData.fullName;
        if (headerBalance) headerBalance.textContent = userData.balance || 'R$ 0,00';
    }

    // Dados de exemplo dos jogos
    const gamesData = {
        featured: [
            {
                id: 'enchanted-glade',
                title: 'Enchanted Glade',
                description: 'Explore um mundo mágico repleto de mistérios e criaturas encantadas.',
                image: 'imagens/enchantedglade.png',
                originalPrice: 149.90,
                currentPrice: 89.90,
                discount: 40,
                tags: ['Aventura', 'Fantasia', 'Exploração']
            },
            {
                id: 'speed-rush',
                title: 'Speed Rush',
                description: 'Passe por todos os obstáculos com a velocidade máxima!',
                image: 'imagens/speedrush.png',
                originalPrice: 149.90,
                currentPrice: 89.90,
                discount: 40,
                tags: ['Corrida', 'Arcade', 'Multiplayer']
            },
            {
                id: 'top-recipes',
                title: 'Top Recipes',
                description: 'Seja o chef mais famoso do mundo!',
                image: 'imagens/toprecipes.png',
                originalPrice: 79.90,
                currentPrice: 55.90,
                discount: 30,
                tags: ['Simulação', 'Culinária', 'Casual']
            }
        ],
        specialOffers: [
            {
                id: 'soccer-league',
                title: 'Soccer League',
                description: 'Viva a emoção do futebol com gráficos realistas e jogabilidade intuitiva.',
                image: 'imagens/soccerleague.png',
                originalPrice: 199.90,
                currentPrice: 99.90,
                discount: 50,
                tags: ['Esporte', 'Futebol', 'Multiplayer']
            },
            {
                id: 'speed-rush',
                title: 'Speed Rush',
                description: 'Passe por todos os obstáculos com a velocidade máxima!',
                image: 'imagens/speedrush.png',
                originalPrice: 149.90,
                currentPrice: 89.90,
                discount: 40,
                tags: ['Corrida', 'Arcade', 'Multiplayer']
            },
            {
                id: 'sunny-days',
                title: 'Sunny Days',
                description: 'Explore um mundo vibrante e colorido!',
                image: 'imagens/sunnydays.png',
                originalPrice: 69.90,
                currentPrice: 52.90,
                discount: 25,
                tags: ['Simulação', 'Fantasia', 'Aventura']
            }
        ],
        newReleases: [
            {
                id: 'mystic-quest',
                title: 'Mystic Quest',
                description: 'Embarque em uma jornada épica em um mundo mágico!',
                image: 'imagens/mysticquest.png',
                originalPrice: 129.90,
                currentPrice: 103.90,
                discount: 20,
                tags: ['RPG', 'Fantasia', 'Aventura']
            },
            {
                id: 'urban-codes',
                title: 'Urban Codes',
                description: 'Entre no mundo futurista da tecnologia e hacking!',
                image: 'imagens/urbancodes.png',
                originalPrice: 159.90,
                currentPrice: 135.90,
                discount: 15,
                tags: ['Ação', 'Aventura', 'Tiro']
            },
            {
                id: 'dragon-domain',
                title: 'Dragon Domain',
                description: 'Entre no reino dos dragões e torne-se um Cavaleiro de Dragão!',
                image: 'imagens/dragondomain.png',
                originalPrice: 179.90,
                currentPrice: 134.90,
                discount: 25,
                tags: ['RPG', 'Fantasia', 'Ação']
            },
            {
                id: 'cyber-mission-2088',
                title: 'Cyber Mission 2088',
                description: 'Entre no futuro da guerra como um soldado cibernético!',
                image: 'imagens/cybermission2088.png',
                originalPrice: 199.90,
                currentPrice: 129.90,
                discount: 35,
                tags: ['FPS', 'Sci-Fi', 'Multiplayer']
            }
        ]
    };

    // Carousel functionality
    document.addEventListener('DOMContentLoaded', function() {
        const slides = document.querySelectorAll('.featured-slide');
        const dotsContainer = document.querySelector('.carousel-dots');
        let currentSlide = 0;

        // Create dots
        slides.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });

        // Function to go to a specific slide
        function goToSlide(index) {
            // Remove active class from current slide and dot
            slides[currentSlide].classList.remove('active');
            dotsContainer.children[currentSlide].classList.remove('active');

            // Update current slide index
            currentSlide = index;

            // Add active class to new slide and dot
            slides[currentSlide].classList.add('active');
            dotsContainer.children[currentSlide].classList.add('active');
        }

        // Function to go to next slide
        function nextSlide() {
            const next = (currentSlide + 1) % slides.length;
            goToSlide(next);
        }

        // Start the carousel
        setInterval(nextSlide, 5000);

        // Initialize first slide
        goToSlide(0);
    });

    // Inicializar grid de ofertas especiais
    function initSpecialOffers() {
        const offersGrid = document.querySelector('.offers-grid');
        if (!offersGrid) return;

        offersGrid.innerHTML = '';
        gamesData.specialOffers.forEach(game => {
            const card = createGameCard(game);
            offersGrid.appendChild(card);
        });
    }

    // Inicializar grid de lançamentos
    function initNewReleases() {
        const releasesGrid = document.querySelector('.releases-grid');
        if (!releasesGrid) return;

        releasesGrid.innerHTML = '';
        gamesData.newReleases.forEach(game => {
            const card = createGameCard(game);
            releasesGrid.appendChild(card);
        });
    }

    // Criar card de jogo
    function createGameCard(game) {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.innerHTML = `
            <a href="games/${game.id}.html" class="game-link">
                <img src="${game.image}" alt="${game.title}">
                <div class="game-info">
                    <h3 class="game-title">${game.title}</h3>
                    <div class="game-tags">
                        ${game.tags.map(tag => `<span class="game-tag">${tag}</span>`).join('')}
                    </div>
                    ${game.discount ? `
                        <div class="game-price">
                            <div class="price-info">
                                <div class="discount-badge">-${game.discount}%</div>
                                <div class="prices">
                                    <span class="original-price">R$ ${game.originalPrice.toFixed(2)}</span>
                                    <span class="current-price">R$ ${game.currentPrice.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    ` : `
                        <div class="game-price">
                            <span class="current-price">${game.price === 0 ? 'Grátis' : `R$ ${game.price.toFixed(2)}`}</span>
                        </div>
                    `}
                </div>
            </a>
            <button class="buy-button" data-game-id="${game.id}">Comprar</button>
        `;
        return card;
    }

    // Função de busca
    function handleSearch() {
        const searchTerm = searchInput.value.toLowerCase();
        const allGames = [...gamesData.specialOffers, ...gamesData.newReleases];
        const filteredGames = allGames.filter(game => 
            game.title.toLowerCase().includes(searchTerm)
        );

        // Atualizar grids com resultados da busca
        const offersGrid = document.querySelector('.offers-grid');
        const releasesGrid = document.querySelector('.releases-grid');
        
        if (!offersGrid || !releasesGrid) return;

        offersGrid.innerHTML = '';
        releasesGrid.innerHTML = '';

        if (filteredGames.length > 0) {
            filteredGames.forEach(game => {
                const card = createGameCard(game);
                offersGrid.appendChild(card);
            });
        } else {
            offersGrid.innerHTML = '<p class="no-results">Nenhum jogo encontrado</p>';
        }
    }

    // Event Listeners
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }

    // Inicialização
    updateUserInfo();
    initSpecialOffers();
    initNewReleases();

    // Configurar listener para atualizações em tempo real
    UserData.addListener(updateUserInfo);
}); 