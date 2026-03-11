document.addEventListener('DOMContentLoaded', function() {
    // Verificar se o usuário está logado
    let userData = UserData.getAll();
    if (!userData || !userData.isLoggedIn) {
        window.location.href = 'login-subs.html';
        return;
    }

    // Inicializar biblioteca se não existir
    if (!userData.library) {
        userData.library = [];
    }

    console.log('--- Início do Carregamento da Biblioteca ---');
    console.log('userData antes de adicionar jogos da Maets:', userData);

    // Adicionar jogos originais da Maets à biblioteca se ainda não estiverem lá
    const gamesData = {
        'enchanted-glade': {
            title: 'Enchanted Glade',
            description: 'Explore um mundo mágico repleto de mistérios e criaturas encantadas.',
            image: 'imagens/enchantedglade.png',
            tags: ['Aventura', 'Fantasia', 'Exploração'],
            category: 'RPG',
            lastPlayed: null,
            playTime: 0,
            rating: 4.5,
            size: '2.5 GB',
            releaseDate: '2024-01-15',
            developer: 'Magic Studios',
            publisher: 'Maets Games'
        },
        'speed-rush': {
            title: 'Speed Rush',
            description: 'Passe por todos os obstáculos com a velocidade máxima!',
            image: 'imagens/speedrush.png',
            tags: ['Corrida', 'Arcade', 'Multiplayer'],
            category: 'Arcade',
            lastPlayed: null,
            playTime: 0,
            rating: 4.2,
            size: '1.8 GB',
            releaseDate: '2024-02-01',
            developer: 'Speed Games',
            publisher: 'Maets Games'
        },
        'top-recipes': {
            title: 'Top Recipes',
            description: 'Seja o chef mais famoso do mundo!',
            image: 'imagens/toprecipes.png',
            tags: ['Simulação', 'Culinária', 'Casual'],
            category: 'Simulação',
            lastPlayed: null,
            playTime: 0,
            rating: 4.0,
            size: '1.2 GB',
            releaseDate: '2024-01-20',
            developer: 'Cooking Games',
            publisher: 'Maets Games'
        },
        'soccer-league': {
            title: 'Soccer League',
            description: 'Viva a emoção do futebol com gráficos realistas e jogabilidade intuitiva.',
            image: 'imagens/soccerleague.png',
            tags: ['Esporte', 'Futebol', 'Multiplayer'],
            category: 'Esporte',
            lastPlayed: null,
            playTime: 0,
            rating: 4.7,
            size: '3.5 GB',
            releaseDate: '2024-02-10',
            developer: 'Sports Games',
            publisher: 'Maets Games'
        },
        'sunny-days': {
            title: 'Sunny Days',
            description: 'Explore um mundo vibrante e colorido!',
            image: 'imagens/sunnydays.png',
            tags: ['Aventura', 'Exploração', 'Relaxante'],
            category: 'Aventura',
            lastPlayed: null,
            playTime: 0,
            rating: 4.3,
            size: '1.5 GB',
            releaseDate: '2024-01-25',
            developer: 'Sunny Games',
            publisher: 'Maets Games'
        },
        'mystic-quest': {
            title: 'Mystic Quest',
            description: 'Embarque em uma jornada épica em um mundo mágico!',
            image: 'imagens/mysticquest.png',
            tags: ['RPG', 'Fantasia', 'Aventura'],
            category: 'RPG',
            lastPlayed: null,
            playTime: 0,
            rating: 4.8,
            size: '4.2 GB',
            releaseDate: '2024-02-05',
            developer: 'Epic Games',
            publisher: 'Maets Games'
        },
        'urban-codes': {
            title: 'Urban Codes',
            description: 'Entre no mundo futurista da tecnologia e hacking!',
            image: 'imagens/urbancodes.png',
            tags: ['Ação', 'Aventura', 'Cyberpunk'],
            category: 'Ação',
            lastPlayed: null,
            playTime: 0,
            rating: 4.4,
            size: '3.8 GB',
            releaseDate: '2024-02-15',
            developer: 'Cyber Games',
            publisher: 'Maets Games'
        },
        'dragon-domain': {
            title: 'Dragon Domain',
            description: 'Entre no reino dos dragões e torne-se um Cavaleiro de Dragão!',
            image: 'imagens/dragondomain.png',
            tags: ['RPG', 'Fantasia', 'Ação'],
            category: 'RPG',
            lastPlayed: null,
            playTime: 0,
            rating: 4.6,
            size: '4.5 GB',
            releaseDate: '2024-02-20',
            developer: 'Dragon Games',
            publisher: 'Maets Games'
        },
        'cyber-mission-2088': {
            title: 'Cyber Mission 2088',
            description: 'Entre no futuro da guerra como um soldado cibernético!',
            image: 'imagens/cybermission2088.png',
            tags: ['FPS', 'Sci-Fi', 'Multiplayer'],
            category: 'FPS',
            lastPlayed: null,
            playTime: 0,
            rating: 4.9,
            size: '5.2 GB',
            releaseDate: '2024-02-25',
            developer: 'Future Games',
            publisher: 'Maets Games'
        }
    };

    for (const gameId in gamesData) {
        if (gamesData[gameId].publisher === 'Maets Games' && !userData.library.some(game => game.id === gameId)) {
            userData.library.push({ id: gameId });
        }
    }
    localStorage.setItem('userData', JSON.stringify(userData)); // Salvar as alterações na biblioteca

    console.log('userData depois de adicionar jogos da Maets:', JSON.parse(localStorage.getItem('userData')));

    // Inicializar jogos instalados se não existir
    if (!userData.installedGames) {
        userData.installedGames = [];
        localStorage.setItem('userData', JSON.stringify(userData));
    }

    // Inicializar estatísticas de jogo se não existirem
    if (!userData.gameStats) {
        userData.gameStats = {};
        localStorage.setItem('userData', JSON.stringify(userData));
    }

    // Atualizar informações do usuário no header
    document.getElementById('header-avatar').src = userData.avatar || './imagens/default-avatar.png';
    document.querySelector('.username').textContent = userData.fullName;
    document.querySelector('.balance').textContent = userData.balance;

    // Função para atualizar estatísticas da biblioteca
    function updateLibraryStats() {
        const totalGames = userData.library.length;
        const installedGames = userData.installedGames.length;
        const totalPlayTime = Object.values(userData.gameStats).reduce((total, stats) => total + (stats.playTime || 0), 0);
        const totalHours = Math.floor(totalPlayTime / 60);

        document.querySelector('.stat-item:nth-child(1) .stat-value').textContent = totalGames;
        document.querySelector('.stat-item:nth-child(2) .stat-value').textContent = installedGames;
        document.querySelector('.stat-item:nth-child(3) .stat-value').textContent = `${totalHours}h`;
    }

    // Função para criar o card de um jogo
    function createGameCard(game) {
        const gameData = gamesData[game.id];
        if (!gameData) return '';

        const isInstalled = userData.installedGames.includes(game.id);
        const gameStats = userData.gameStats[game.id] || { lastPlayed: null, playTime: 0 };
        const lastPlayed = gameStats.lastPlayed ? new Date(gameStats.lastPlayed).toLocaleDateString() : 'Nunca jogado';
        const playTime = gameStats.playTime ? `${Math.floor(gameStats.playTime / 60)}h ${gameStats.playTime % 60}m` : '0h';

        return `
            <div class="game-card" data-category="${gameData.category}">
                <a href="games/${game.id}.html" class="game-link">
                    <div class="game-cover">
                        <img src="${gameData.image}" alt="${gameData.title}">
                        <div class="game-status ${isInstalled ? 'installed' : 'not-installed'}">
                            ${isInstalled ? 'Instalado' : 'Não instalado'}
                        </div>
                        <div class="game-rating">
                            <span class="stars">${'★'.repeat(Math.floor(gameData.rating))}${'☆'.repeat(5-Math.floor(gameData.rating))}</span>
                            <span class="rating-value">${gameData.rating}</span>
                        </div>
                    </div>
                    <div class="game-info">
                        <h3>${gameData.title}</h3>
                        <p class="game-description">${gameData.description}</p>
                        <div class="game-meta">
                            <span class="game-category">${gameData.category}</span>
                            <span class="game-size">${gameData.size}</span>
                            <span class="game-playtime">${playTime}</span>
                            <span class="game-last-played">${lastPlayed}</span>
                        </div>
                        <div class="game-tags">
                            ${gameData.tags.map(tag => `<span class="game-tag">${tag}</span>`).join('')}
                        </div>
                    </div>
                </a>
                <div class="game-actions">
                    <button class="play-button" data-game-id="${game.id}" ${!isInstalled ? 'disabled' : ''}>
                        <i class="fas fa-play"></i> Jogar
                    </button>
                    <button class="install-button" data-game-id="${game.id}" ${isInstalled ? 'disabled' : ''}>
                        <i class="fas fa-download"></i> Instalar
                    </button>
                    <button class="uninstall-button" data-game-id="${game.id}" ${!isInstalled ? 'disabled' : ''}>
                        <i class="fas fa-trash"></i> Desinstalar
                    </button>
                </div>
            </div>
        `;
    }

    // Função para atualizar a biblioteca
    function updateLibrary(games) {
        console.log('Chamando updateLibrary com os seguintes jogos:', games);
        const libraryContainer = document.querySelector('.library-games');
        if (games && games.length > 0) {
            libraryContainer.innerHTML = games.map(game => createGameCard(game)).join('');
            setupActionButtons();
        } else {
            libraryContainer.innerHTML = '<p class="no-games">Você ainda não tem jogos na sua biblioteca.</p>';
        }
        console.log('Conteúdo do .library-games após atualização:', libraryContainer.innerHTML);
        updateLibraryStats();
    }

    // Função para ordenar jogos
    function sortGames(games, sortBy) {
        return [...games].sort((a, b) => {
            const gameA = gamesData[a.id];
            const gameB = gamesData[b.id];
            const statsA = userData.gameStats[a.id] || { lastPlayed: null, playTime: 0 };
            const statsB = userData.gameStats[b.id] || { lastPlayed: null, playTime: 0 };
            
            switch (sortBy) {
                case 'name':
                    return gameA.title.localeCompare(gameB.title);
                case 'rating':
                    return gameB.rating - gameA.rating;
                case 'playtime':
                    return statsB.playTime - statsA.playTime;
                case 'lastPlayed':
                    if (!statsA.lastPlayed) return 1;
                    if (!statsB.lastPlayed) return -1;
                    return new Date(statsB.lastPlayed) - new Date(statsA.lastPlayed);
                default:
                    return 0;
            }
        });
    }

    // Função para configurar os botões de ação
    function setupActionButtons() {
        document.querySelectorAll('.play-button').forEach(button => {
            button.addEventListener('click', function() {
                const gameId = this.dataset.gameId;
                const game = gamesData[gameId];
                if (game && userData.installedGames.includes(gameId)) {
                    // Simular início do jogo
                    const now = new Date();
                    if (!userData.gameStats[gameId]) {
                        userData.gameStats[gameId] = { lastPlayed: now, playTime: 0 };
                    } else {
                        userData.gameStats[gameId].lastPlayed = now;
                    }
                    localStorage.setItem('userData', JSON.stringify(userData));
                    alert(`Iniciando ${game.title}...`);
                }
            });
        });

        document.querySelectorAll('.install-button').forEach(button => {
            button.addEventListener('click', function() {
                const gameId = this.dataset.gameId;
                const game = gamesData[gameId];
                if (game && !userData.installedGames.includes(gameId)) {
                    // Simular instalação
                    const progressBar = document.createElement('div');
                    progressBar.className = 'install-progress';
                    this.parentElement.appendChild(progressBar);
                    this.disabled = true;

                    let progress = 0;
                    const interval = setInterval(() => {
                        progress += 5;
                        progressBar.style.width = `${progress}%`;
                        if (progress >= 100) {
                            clearInterval(interval);
                            progressBar.remove();
                            userData.installedGames.push(gameId);
                            localStorage.setItem('userData', JSON.stringify(userData));
                            updateLibrary(userData.library);
                            alert(`${game.title} foi instalado com sucesso!`);
                        }
                    }, 200);
                }
            });
        });

        document.querySelectorAll('.uninstall-button').forEach(button => {
            button.addEventListener('click', function() {
                const gameId = this.dataset.gameId;
                const game = gamesData[gameId];
                if (game && userData.installedGames.includes(gameId)) {
                    if (confirm(`Deseja desinstalar ${game.title}?`)) {
                        // Simular desinstalação
                        const progressBar = document.createElement('div');
                        progressBar.className = 'uninstall-progress';
                        this.parentElement.appendChild(progressBar);
                        this.disabled = true;

                        let progress = 0;
                        const interval = setInterval(() => {
                            progress += 10;
                            progressBar.style.width = `${progress}%`;
                            if (progress >= 100) {
                                clearInterval(interval);
                                progressBar.remove();
                                userData.installedGames = userData.installedGames.filter(id => id !== gameId);
                                localStorage.setItem('userData', JSON.stringify(userData));
                                updateLibrary(userData.library);
                                alert(`${game.title} foi desinstalado com sucesso!`);
                            }
                        }, 100);
                    }
                }
            });
        });
    }

    // Configurar filtros e ordenação
    const filterButtons = document.querySelectorAll('.filter-button');
    const sortSelect = document.querySelector('.sort-select');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            let filteredGames = [...userData.library];

            switch (filter) {
                case 'all':
                    break;
                case 'installed':
                    filteredGames = filteredGames.filter(game => userData.installedGames.includes(game.id));
                    break;
                case 'recent':
                    filteredGames = filteredGames.filter(game => userData.gameStats[game.id]?.lastPlayed);
                    filteredGames.sort((a, b) => {
                        const dateA = new Date(userData.gameStats[a.id]?.lastPlayed || 0);
                        const dateB = new Date(userData.gameStats[b.id]?.lastPlayed || 0);
                        return dateB - dateA;
                    });
                    break;
            }

            const sortBy = sortSelect.value;
            filteredGames = sortGames(filteredGames, sortBy);
            updateLibrary(filteredGames);
        });
    });

    sortSelect.addEventListener('change', function() {
        const activeFilter = document.querySelector('.filter-button.active').dataset.filter;
        let filteredGames = [...userData.library];

        switch (activeFilter) {
            case 'installed':
                filteredGames = filteredGames.filter(game => userData.installedGames.includes(game.id));
                break;
            case 'recent':
                filteredGames = filteredGames.filter(game => userData.gameStats[game.id]?.lastPlayed);
                break;
        }

        filteredGames = sortGames(filteredGames, this.value);
        updateLibrary(filteredGames);
    });

    // Configurar barra de pesquisa
    const searchInput = document.querySelector('.library-search input');
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const filteredGames = userData.library.filter(game => {
            const gameData = gamesData[game.id];
            return gameData && (
                gameData.title.toLowerCase().includes(searchTerm) ||
                gameData.description.toLowerCase().includes(searchTerm) ||
                gameData.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
                gameData.category.toLowerCase().includes(searchTerm)
            );
        });

        const sortBy = sortSelect.value;
        const sortedGames = sortGames(filteredGames, sortBy);
        updateLibrary(sortedGames);
    });

    // Inicializar biblioteca
    updateLibrary(userData.library);
    console.log('--- Fim do Carregamento da Biblioteca ---');
}); 