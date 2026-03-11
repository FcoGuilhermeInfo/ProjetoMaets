document.addEventListener('DOMContentLoaded', function() {
    // Verificar se o usuário está logado
    const userData = UserData.getAll();
    if (!userData || !userData.isLoggedIn) {
        window.location.href = '../login-subs.html';
        return;
    }

    // Obter o ID do jogo da URL ou do nome do arquivo
    let gameId;
    const urlParams = new URLSearchParams(window.location.search);
    
    // Verifica se a URL contém 'game-details.html'
    if (window.location.pathname.includes('game-details.html')) {
        gameId = urlParams.get('id');
    } else {
        // Extrai o ID do jogo do nome do arquivo (ex: 'dragon-domain.html' -> 'dragon-domain')
        const pathSegments = window.location.pathname.split('/');
        const fileName = pathSegments[pathSegments.length - 1];
        gameId = fileName.replace('.html', '');
    }

    console.log('Current Pathname:', window.location.pathname);
    console.log('Current Search Params:', window.location.search);
    console.log('Extracted Game ID:', gameId);

    // Dados dos jogos
    const gamesData = {
        'enchanted-glade': {
            title: 'Enchanted Glade',
            description: 'Enchanted Glade é um jogo de aventura e exploração que te leva a um mundo mágico cheio de mistérios e criaturas encantadas. Explore florestas encantadas, resolva quebra-cabeças e descubra segredos antigos enquanto interage com personagens únicos e desenvolve suas habilidades mágicas.',
            lore: 'Em um reino esquecido pelo tempo, uma antiga maldição ameaça a harmonia entre os reinos mágicos. Como guardião escolhido, você deve percorrer os caminhos do Bosque Encantado, desvendar os segredos dos antigos druidas e restaurar o equilíbrio entre as forças da natureza. Cada decisão que você tomar moldará o destino deste mundo mágico.',
            coverImage: '../imagens/enchantedglade.png',
            originalPrice: 89.90,
            currentPrice: 59.90
        },
        'speed-rush': {
            title: 'Speed Rush',
            description: 'Speed Rush é um jogo de corrida de alta velocidade que coloca você no volante dos carros mais potentes do mundo. Compita em pistas desafiadoras, personalize seu veículo e domine as técnicas de derrapagem para se tornar o campeão das corridas.',
            lore: 'Em um futuro próximo, as corridas de rua se tornaram o esporte mais popular do mundo. Você é um piloto promissor que busca sua chance de brilhar no cenário internacional. Com determinação e habilidade, você deve provar seu valor nas pistas mais perigosas e desafiadoras do planeta.',
            coverImage: '../imagens/speedrush.png',
            originalPrice: 79.90,
            currentPrice: 49.90
        },
        'top-recipes': {
            title: 'Top Recipes',
            description: 'Top Recipes é um jogo de culinária que te coloca no papel de um chef em ascensão. Crie pratos deliciosos, gerencie seu restaurante e compita com outros chefs para se tornar o melhor da cidade.',
            lore: 'Em uma cidade famosa por sua cena gastronômica, você herda um pequeno restaurante de família. Com receitas secretas passadas por gerações e sua paixão pela culinária, você deve transformar seu modesto estabelecimento em um dos restaurantes mais prestigiados da cidade.',
            coverImage: '../imagens/toprecipes.png',
            originalPrice: 69.90,
            currentPrice: 39.90
        },
        'soccer-league': {
            title: 'Soccer League',
            description: 'Soccer League é um jogo de futebol que te permite criar e gerenciar seu próprio time. Contrate jogadores, desenvolva táticas e leve seu clube à glória nas competições mais importantes do mundo.',
            lore: 'Em um mundo onde o futebol se tornou o esporte mais popular, você é escolhido para comandar um clube histórico que busca retornar aos seus dias de glória. Com determinação e estratégia, você deve reconstruir o time, formar novos talentos e conquistar títulos importantes.',
            coverImage: '../imagens/soccerleague.png',
            originalPrice: 99.90,
            currentPrice: 69.90
        },
        'sunny-days': {
            title: 'Sunny Days',
            description: 'Sunny Days é um jogo de simulação de vida que te permite criar e personalizar sua própria história. Construa sua casa, desenvolva relacionamentos e viva aventuras em uma cidade vibrante e cheia de possibilidades.',
            lore: 'Em uma pequena cidade à beira-mar, você começa uma nova vida cheia de oportunidades. Cada dia traz novas experiências, amizades e desafios. Suas escolhas moldarão seu destino e o destino daqueles ao seu redor neste mundo cheio de possibilidades.',
            coverImage: '../imagens/sunnydays.png',
            originalPrice: 89.90,
            currentPrice: 59.90
        },
        'mystic-quest': {
            title: 'Mystic Quest',
            description: 'Mystic Quest é um RPG de fantasia que te leva a uma jornada épica através de reinos mágicos. Crie seu personagem, aprenda magias poderosas e enfrente desafios que testarão suas habilidades e coragem.',
            lore: 'Em um mundo onde a magia e a tecnologia se entrelaçam, uma antiga profecia fala sobre um herói que trará equilíbrio entre as forças do bem e do mal. Como o escolhido, você deve percorrer os reinos mágicos, desvendar segredos ancestrais e enfrentar desafios que definirão o destino deste mundo.',
            coverImage: '../imagens/mysticquest.png',
            originalPrice: 119.90,
            currentPrice: 89.90
        },
        'urban-codes': {
            title: 'Urban Codes',
            description: 'Urban Codes é um jogo de ação e aventura que se passa em uma cidade futurista. Como um hacker habilidoso, você deve usar suas habilidades para desvendar conspirações e combater a corrupção em um mundo dominado pela tecnologia.',
            lore: 'Em uma metrópole controlada por megacorporações, você é um hacker que descobriu evidências de uma conspiração que ameaça a liberdade de todos os cidadãos. Usando suas habilidades e aliados, você deve infiltrar-se nas redes corporativas, expor a verdade e lutar pela liberdade neste mundo distópico.',
            coverImage: '../imagens/urbancodes.png',
            originalPrice: 109.90,
            currentPrice: 79.90
        },
        'dragon-domain': {
            title: 'Dragon Domain',
            description: 'Entre no reino dos dragões! Seja um Cavaleiro de Dragão, treinado para montar e lutar ao lado dessas criaturas majestosas.',
            coverImage: '../imagens/dragondomain.png',
            originalPrice: 179.90,
            currentPrice: 134.90,
            discount: 25,
            requirements: {
                minimum: {
                    os: 'Windows 10 64-bit',
                    processor: 'Intel Core i5-6600K ou AMD Ryzen 5 1600',
                    memory: '8 GB',
                    graphics: 'NVIDIA GTX 1060 6GB ou AMD RX 580',
                    storage: '45 GB'
                },
                recommended: {
                    os: 'Windows 10 64-bit',
                    processor: 'Intel Core i7-8700K ou AMD Ryzen 7 2700X',
                    memory: '16 GB',
                    graphics: 'NVIDIA RTX 2070 ou AMD RX 5700 XT',
                    storage: '45 GB'
                }
            },
            developer: 'Maets Fantasy',
            publisher: 'Maets Games',
            releaseDate: '01/05/2024',
            platforms: 'Windows, PlayStation 5, Xbox Series X|S',
            categories: ['RPG', 'Fantasia', 'Ação']
        },
        'cyber-mission-2088': {
            title: 'Cyber Mission 2088',
            description: 'Entre no futuro da guerra! Seja um soldado cibernético equipado com tecnologia de ponta e armas avançadas.',
            coverImage: '../imagens/cybermission2088.png',
            originalPrice: 199.90,
            currentPrice: 129.90,
            discount: 35,
            requirements: {
                minimum: {
                    os: 'Windows 10 64-bit',
                    processor: 'Intel Core i5-6600K ou AMD Ryzen 5 1600',
                    memory: '8 GB',
                    graphics: 'NVIDIA GTX 1060 6GB ou AMD RX 580',
                    storage: '50 GB'
                },
                recommended: {
                    os: 'Windows 10 64-bit',
                    processor: 'Intel Core i7-8700K ou AMD Ryzen 7 2700X',
                    memory: '16 GB',
                    graphics: 'NVIDIA RTX 2070 ou AMD RX 5700 XT',
                    storage: '50 GB'
                }
            },
            developer: 'Maets FPS',
            publisher: 'Maets Games',
            releaseDate: '15/05/2024',
            platforms: 'Windows, PlayStation 5, Xbox Series X|S',
            categories: ['FPS', 'Sci-Fi', 'Multiplayer']
        }
    };

    // Carregar dados do jogo
    const gameData = gamesData[gameId];
    console.log('Game Data found:', gameData);
    if (!gameData) {
        console.error('Game data not found for ID:', gameId);
        window.location.href = '../store.html';
        return;
    }

    // Atualizar título da página
    document.title = `${gameData.title} - MAETS`;

    // Atualizar informações do jogo
    document.querySelector('.game-cover img').src = gameData.coverImage;
    document.querySelector('.game-header-info h1').textContent = gameData.title;
    document.querySelector('.game-description p').textContent = gameData.description;
    document.querySelector('.game-lore p').textContent = gameData.lore;

    // Atualizar preços
    document.querySelector('.original-price').textContent = `R$ ${gameData.originalPrice.toFixed(2)}`;
    document.querySelector('.current-price').textContent = `R$ ${gameData.currentPrice.toFixed(2)}`;
    document.querySelector('.discount-badge').textContent = `-${gameData.discount}%`;

    // Atualizar requisitos do sistema
    const minReqs = gameData.requirements.minimum;
    const recReqs = gameData.requirements.recommended;

    document.querySelector('.requirement-section:nth-child(1) ul').innerHTML = `
        <li><strong>SO:</strong> ${minReqs.os}</li>
        <li><strong>Processador:</strong> ${minReqs.processor}</li>
        <li><strong>Memória:</strong> ${minReqs.memory}</li>
        <li><strong>Placa de vídeo:</strong> ${minReqs.graphics}</li>
        <li><strong>Armazenamento:</strong> ${minReqs.storage}</li>
    `;

    document.querySelector('.requirement-section:nth-child(2) ul').innerHTML = `
        <li><strong>SO:</strong> ${recReqs.os}</li>
        <li><strong>Processador:</strong> ${recReqs.processor}</li>
        <li><strong>Memória:</strong> ${recReqs.memory}</li>
        <li><strong>Placa de vídeo:</strong> ${recReqs.graphics}</li>
        <li><strong>Armazenamento:</strong> ${recReqs.storage}</li>
    `;

    // Atualizar informações adicionais
    document.querySelector('.info-section:nth-child(1) ul').innerHTML = `
        <li><strong>Desenvolvedor:</strong> ${gameData.developer}</li>
        <li><strong>Publicador:</strong> ${gameData.publisher}</li>
        <li><strong>Data de lançamento:</strong> ${gameData.releaseDate}</li>
        <li><strong>Plataformas:</strong> ${gameData.platforms}</li>
    `;

    // Atualizar categorias
    const categoriesContainer = document.querySelector('.game-categories');
    categoriesContainer.innerHTML = gameData.categories.map(category => 
        `<span class="category-tag">${category}</span>`
    ).join('');

    // Configurar botão de compra
    const buyButton = document.querySelector('.buy-button');
    buyButton.addEventListener('click', function() {
        const gameId = this.dataset.gameId;
        const gameData = gamesData[gameId];
        
        if (!gameData) {
            alert('Jogo não encontrado!');
            return;
        }

        if (userData.balance < gameData.currentPrice) {
            alert('Saldo insuficiente para realizar a compra!');
            return;
        }

        if (confirm(`Deseja comprar ${gameData.title} por R$ ${gameData.currentPrice.toFixed(2)}?`)) {
            // Atualizar saldo do usuário
            userData.balance -= gameData.currentPrice;
            localStorage.setItem('userData', JSON.stringify(userData));

            // Adicionar jogo à biblioteca
            if (!userData.library) {
                userData.library = [];
            }
            userData.library.push({
                id: gameId,
                title: gameData.title,
                purchaseDate: new Date().toISOString()
            });
            localStorage.setItem('userData', JSON.stringify(userData));

            alert('Compra realizada com sucesso! O jogo foi adicionado à sua biblioteca.');
            window.location.href = '../library.html';
        }
    });
}); 