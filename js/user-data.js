// Sistema centralizado de gerenciamento de dados do usuário
const UserData = {
    // Dados padrão do usuário
    defaultData: {
        fullName: 'Nome do Usuário',
        email: '',
        bio: 'Olá! Este é o meu perfil na MAETS.',
        avatar: 'imagens/default-avatar.png', // Caminho padrão do avatar
        balance: 'R$ 150,00',
        games: 12, // Exemplo de quantidade de jogos
        dlcs: 35, // Exemplo de quantidade de DLCs
        wishlist: 8, // Exemplo de quantidade de itens na lista de desejos
        friends: 24, // Exemplo de quantidade de amigos
        level: 5,
        library: [],
        achievements: [
            { icon: 'fa-trophy', title: 'Primeiro Jogo', description: 'Adicionou seu primeiro jogo à biblioteca' },
            { icon: 'fa-users', title: 'Social', description: 'Adicionou 10 amigos' },
            { icon: 'fa-clock', title: 'Veterano', description: 'Completou 100 horas de jogo' },
            { icon: 'fa-star', title: 'Colecionador', description: 'Adicionou 10 jogos à biblioteca' }
        ],
        recentActivity: [
            { icon: 'fa-gamepad', title: 'Jogou Counter-Strike 2', time: 'Há 2 horas' },
            { icon: 'fa-shopping-cart', title: 'Comprou Red Dead Redemption 2', time: 'Há 1 dia' },
            { icon: 'fa-user-plus', title: 'Adicionou novo amigo', time: 'Há 2 dias' }
        ],
        isLoggedIn: false,
        groups: [
            { image: 'imagens/maetslogo.png', name: 'MAETS Fan Club', members: '5000' },
            { image: 'imagens/grupodi.png', name: 'Desenvolvedores Independentes', members: '1200' }
        ]
    },

    // Credenciais de login padrão
    defaultCredentials: {
        email: 'usuario@maets.com',
        password: '123456'
    },

    // Verificar login
    checkLogin(email, password) {
        return email === this.defaultCredentials.email && 
               password === this.defaultCredentials.password;
    },

    // Fazer login
    login(email, password) {
        if (this.checkLogin(email, password)) {
            const userData = this.getAll();
            userData.isLoggedIn = true;
            userData.email = email;
            // Ensure balance is set to default if not present
            if (!userData.balance) {
                userData.balance = this.defaultData.balance;
            }
            this.update(userData);
            return true;
        }
        return false;
    },

    // Fazer logout
    logout() {
        const userData = this.getAll();
        userData.isLoggedIn = false;
        this.update(userData);
    },

    // Verificar se está logado
    isLoggedIn() {
        const userData = this.getAll();
        return userData.isLoggedIn === true;
    },

    // Obter todos os dados do usuário
    getAll() {
        const data = localStorage.getItem('userData');
        let localData = data ? JSON.parse(data) : {};

        // Mesclar dados do localStorage com dados padrão
        let mergedData = { ...this.defaultData, ...localData };

        // Ensure balance is set to default if not present or invalid
        if (!mergedData.balance || typeof mergedData.balance !== 'string') {
            mergedData.balance = this.defaultData.balance;
        }

        // --- Validação e limpeza do campo avatar ---
        // Check if the avatar is a string and doesn't look like a large Data URL
        // Data URLs typically start with 'data:image/' and are very long.
        const isDataUrl = typeof mergedData.avatar === 'string' && mergedData.avatar.startsWith('data:image/');
        // Consider invalid if not a string, or if it's a Data URL longer than a reasonable path length (e.g., 200 chars)
        const isInvalidAvatar = typeof mergedData.avatar !== 'string' || (isDataUrl && mergedData.avatar.length > 200);

        if (isInvalidAvatar) {
             console.warn('Invalid or large avatar data found in localStorage. Resetting to default avatar.');
             mergedData.avatar = this.defaultData.avatar; // Reset to default avatar path
             // Note: This only fixes the data loaded into memory. To permanently fix localStorage,
             // we would need to resave the cleaned data. This is handled at initialization.
        }
        // --- Fim da validação do avatar ---


        // Ensure nested arrays exist if not present in saved data (e.g., achievements, activity, groups)
        if (!Array.isArray(mergedData.achievements)) mergedData.achievements = this.defaultData.achievements;
        if (!Array.isArray(mergedData.recentActivity)) mergedData.recentActivity = this.defaultData.recentActivity;
         if (!Array.isArray(mergedData.groups)) mergedData.groups = this.defaultData.groups;
         if (!Array.isArray(mergedData.library)) mergedData.library = this.defaultData.library;


        return mergedData;
    },

    // Atualizar dados específicos
    update(updates) {
        const currentData = this.getAll();

        // Create a copy of updates to avoid modifying the original object
        const updatesToApply = { ...updates };

        // --- Validação e limpeza do campo avatar nas atualizações ---
        if (updatesToApply.avatar !== undefined) {
             const isDataUrl = typeof updatesToApply.avatar === 'string' && updatesToApply.avatar.startsWith('data:image/');
             const isInvalidAvatar = typeof updatesToApply.avatar !== 'string' || (isDataUrl && updatesToApply.avatar.length > 200);

             if (isInvalidAvatar) {
                 console.warn('Attempted to save invalid or large avatar data. Ignoring update for avatar.');
                 delete updatesToApply.avatar; // Remove the invalid avatar data from updates
             } else {
                 // If it seems like a valid path/URL, ensure it's a string
                  updatesToApply.avatar = String(updatesToApply.avatar);
             }
        }
        // --- Fim da validação do avatar ---

        const newData = { ...currentData, ...updatesToApply };

        try {
        localStorage.setItem('userData', JSON.stringify(newData));
             console.log('UserData saved to localStorage:', newData);
        this.notifyListeners(newData);
        } catch (e) {
            console.error('Failed to save userData to localStorage:', e);
             // If QuotaExceededError, maybe clear localStorage or inform user
             if (e.name === 'QuotaExceededError') {
                 console.error('LocalStorage quota exceeded. Unable to save user data.');
                 alert('Erro ao salvar dados do usuário: Espaço de armazenamento local esgotado. Por favor, limpe o cache/dados do site nas configurações do seu navegador.');
                 // Potentially clear localStorage here as a drastic measure if user agrees
                 // if (confirm('Limpar todos os dados locais do site para resolver o problema de armazenamento? (Isso redefinirá seu perfil)')) {
                 //     localStorage.clear();
                 //     window.location.reload(); // Reload the page after clearing
                 // }
             }
        }
    },

    // Atualizar avatar
    updateAvatar(avatarUrl) {
        return this.update({ avatar: avatarUrl });
    },

    // Atualizar perfil
    updateProfile(profileData) {
        const updates = {
            fullName: profileData.fullName,
            bio: profileData.bio
        };
         // Only include avatar in updates if it's explicitly provided and not undefined
        if (profileData.avatar !== undefined) {
            updates.avatar = profileData.avatar;
        }
        return this.update(updates);
    },

    // Atualizar saldo
    updateBalance(newBalance) {
        return this.update({ balance: newBalance });
    },

    // Atualizar estatísticas
    updateStats(stats) {
        return this.update({
            games: stats.games,
            friends: stats.friends,
            level: stats.level
        });
    },

    // Adicionar jogo à biblioteca
    addGame(game) {
        const currentData = this.getAll();
        const library = [...currentData.library, game];
        return this.update({ library });
    },

    // Remover jogo da biblioteca
    removeGame(gameId) {
        const currentData = this.getAll();
        const library = currentData.library.filter(game => game.id !== gameId);
        return this.update({ library });
    },

    // Sistema de notificação para atualizações em tempo real
    listeners: new Set(),

    // Adicionar listener para mudanças
    addListener(callback) {
        this.listeners.add(callback);
    },

    // Remover listener
    removeListener(callback) {
        this.listeners.delete(callback);
    },

    // Notificar todos os listeners
    notifyListeners(newData) {
        this.listeners.forEach(callback => callback(newData));
    }
};

// Inicializar dados se não existirem no localStorage, garantindo que defaultData seja salvo
// ou se os dados existentes estiverem corrompidos (avatar Data URL grande)
const initialDataCheck = localStorage.getItem('userData');
if (!initialDataCheck) {
    console.log('No userData in localStorage, initializing with default data.');
    localStorage.setItem('userData', JSON.stringify(UserData.defaultData));
} else {
    // Attempt to load and validate existing data using getAll, which handles avatar validation
    const existingData = UserData.getAll(); // getAll will validate and potentially reset avatar
    // If getAll reset the avatar, save the cleaned data back
    // Check if the string in localStorage contains 'data:image/' which indicates a likely corrupted avatar
    if (initialDataCheck.includes('data:image/')) {
         console.warn('LocalStorage likely contained invalid avatar data. Saving cleaned data from getAll.');
         try {
             localStorage.setItem('userData', JSON.stringify(existingData));
         } catch (e) {
              console.error('Failed to save cleaned userData during initialization:', e);
         }
    } else {
         // If no obvious corruption, re-save just to ensure latest defaultData structure is merged
         try {
             localStorage.setItem('userData', JSON.stringify(existingData));
         } catch (e) {
             console.error('Failed to re-save existing userData after merge during initialization:', e);
         }
    }
}

// Exportar para uso global
window.UserData = UserData;

// Função para atualizar as informações do usuário no cabeçalho
function updateUserInfo() {
    const userData = JSON.parse(localStorage.getItem('userData'));
    if (userData) {
        document.getElementById('header-avatar').src = userData.avatar;
        document.querySelector('.user-info .username').textContent = userData.fullName;
        document.querySelector('.user-info .balance').textContent = userData.balance;
    }
}

// Função para verificar se o usuário está logado
function isLoggedIn() {
    const userData = JSON.parse(localStorage.getItem('userData'));
    return userData && userData.isLoggedIn;
}

// Função para fazer logout
function logout() {
    localStorage.removeItem('userData');
    window.location.href = 'login-subs.html';
}

// Atualizar informações do usuário quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    updateUserInfo();

    // Adicionar evento de logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }
}); 