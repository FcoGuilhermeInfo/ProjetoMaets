document.addEventListener('DOMContentLoaded', () => {
    // Verificar se está logado
    if (!UserData.isLoggedIn()) {
        window.location.href = 'login-subs.html';
        return;
    }

    // Elementos do DOM
    const avatarInput = document.getElementById('modal-avatar-input');
    const profileAvatar = document.getElementById('profile-avatar');
    const headerAvatar = document.getElementById('header-avatar');
    const userName = document.getElementById('user-name');
    const headerUserName = document.querySelector('.main-nav .user-menu .username');
    const userLevel = document.getElementById('user-level');
    const userEmail = document.getElementById('user-email');
    const fullName = document.getElementById('full-name');
    const userBio = document.getElementById('user-bio');
    const saveButton = document.getElementById('save-profile');
    const logoutButton = document.getElementById('logout-btn');
    const editProfileButton = document.querySelector('.edit-profile-btn');
    const editProfileModal = document.getElementById('edit-profile-modal');
    const closeModalButton = document.querySelector('.close-button');
    const modalAvatarPreview = document.getElementById('modal-avatar-preview');
    const predefinedAvatarOptions = document.querySelectorAll('.predefined-avatar-option');

    let selectedAvatarUrl = null; // Para armazenar a URL do avatar selecionado

    // Carregar dados do usuário
    const userData = UserData.getAll();
    
    // Função para atualizar a UI com os dados do usuário
    function updateUI(data) {
        console.log('updateUI called with data:', data);
        if (profileAvatar) profileAvatar.src = data.avatar;
        if (headerAvatar) headerAvatar.src = data.avatar;
        if (userName) userName.textContent = data.fullName;
        if (headerUserName) headerUserName.textContent = data.fullName;
        if (userLevel) userLevel.textContent = `Nível ${data.level || 1}`;
        if (userEmail) userEmail.value = data.email || '';
        if (fullName) fullName.value = data.fullName || '';
        if (userBio) userBio.value = data.bio || '';
        if (modalAvatarPreview) modalAvatarPreview.src = data.avatar;

        // Atualizar estatísticas
        const statItems = document.querySelectorAll('.profile-stats-steam-like .stat-item');
        if(statItems[0]) statItems[0].querySelector('.stat-value').textContent = data.games || '0';
        if(statItems[1]) statItems[1].querySelector('.stat-value').textContent = data.dlcs || '0';
        if(statItems[2]) statItems[2].querySelector('.stat-value').textContent = data.wishlist || '0';

        // Atualizar conquistas
        updateAchievements(data.achievements);

        // Atualizar atividade recente
        if (data.recentActivity && Array.isArray(data.recentActivity)) {
            updateRecentActivity(data.recentActivity);
        } else {
            console.warn('data.recentActivity is not an array or is undefined:', data.recentActivity);
            updateRecentActivity([]); // Chame com um array vazio para limpar a UI
        }

        // Atualizar grupos
        updateGroups(data.groups);
    }

    // Atualizar UI inicial
    updateUI(userData);

    // Configurar listener para atualizações em tempo real
    UserData.addListener(updateUI);

    // Função para atualizar as conquistas
    function updateAchievements(achievements) {
        console.log('updateAchievements called with achievements:', achievements);
        const achievementsGrid = document.querySelector('.achievements-grid-steam-like');
        if (!achievementsGrid) {
            console.warn('Achievements grid element (.achievements-grid-steam-like) not found!');
            return; // Retorna se o grid não for encontrado
        }

        achievementsGrid.innerHTML = ''; // Limpa a lista atual

        if (!Array.isArray(achievements)) {
            console.error('Achievements data is not an array, cannot update achievements.', achievements);
            return; // Retorna se os dados não forem um array
        }

        achievements.forEach(achievement => {
            const card = document.createElement('div');
            card.className = 'achievement-card-steam-like';
            card.innerHTML = `
                <i class="fas ${achievement.icon} achievement-icon"></i>
                <div class="achievement-title">${achievement.title}</div>
                <div class="achievement-desc">${achievement.description}</div>
            `;
            achievementsGrid.appendChild(card);
        });
    }

    // Função para atualizar a atividade recente
    function updateRecentActivity(activities) {
        const activityList = document.querySelector('.activity-list-steam-like');
        console.log('updateRecentActivity called with activities:', activities);
        if (!Array.isArray(activities)) {
            console.error('activities is not an array, cannot update recent activity.', activities);
            activityList.innerHTML = ''; // Limpa a lista se os dados forem inválidos
            return;
        }
        activityList.innerHTML = '';

        activities.forEach(activity => {
            const item = document.createElement('div');
            item.className = 'activity-item-steam-like';
            item.innerHTML = `
                <i class="fas ${activity.icon} activity-icon"></i>
                <div class="activity-content">
                    <div class="activity-title">${activity.title}</div>
                    <div class="activity-time">${activity.time}</div>
                </div>
            `;
            activityList.appendChild(item);
        });
    }

    // Função para atualizar os grupos
    function updateGroups(groups) {
        const groupsList = document.querySelector('.groups-list-steam-like');
        if (!groupsList) return; // Retorna se o elemento da lista de grupos não for encontrado

        groupsList.innerHTML = ''; // Limpa a lista atual

        if (!Array.isArray(groups)) {
            console.warn('Groups data is not an array:', groups);
            return;
        }

        groups.forEach(group => {
            const item = document.createElement('div');
            item.className = 'group-item-steam-like';
            item.innerHTML = `
                <img src="${group.image}" alt="Group Icon">
                <div class="group-info-steam-like">
                    <div class="group-name">${group.name}</div>
                    <div class="group-members">${group.members} Membros</div>
                </div>
            `;
            groupsList.appendChild(item);
        });
    }

    // Função para abrir o modal
    function openModal() {
        if (!editProfileModal) {
            console.error('Modal element #edit-profile-modal not found!');
            return;
        }
        editProfileModal.classList.add('visible');
        // Carregar dados atuais nos campos do modal
        const userData = UserData.getAll();
        if (fullName) fullName.value = userData.fullName || '';
        if (userBio) userBio.value = userData.bio || '';
        if (modalAvatarPreview) modalAvatarPreview.src = userData.avatar;
        if (userEmail) userEmail.value = userData.email || '';

        // Resetar selectedAvatarUrl para o avatar atual ao abrir o modal
        selectedAvatarUrl = userData.avatar;
        // Marcar o avatar atual como selecionado na galeria
        predefinedAvatarOptions.forEach(option => {
            if (option.dataset.avatarUrl === selectedAvatarUrl) {
                option.classList.add('selected');
            } else {
                option.classList.remove('selected');
            }
        });
    }

    // Função para fechar o modal
    function closeModal() {
        if (!editProfileModal) {
            console.error('Modal element #edit-profile-modal not found!');
            return;
        }
        editProfileModal.classList.remove('visible');
        // Limpar seleção ao fechar o modal
        predefinedAvatarOptions.forEach(option => option.classList.remove('selected'));
    }

    // Abrir modal ao clicar no botão 'Editar Perfil'
    if (editProfileButton) {
        editProfileButton.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    }

    // Fechar modal ao clicar no botão de fechar
    if (closeModalButton) {
        closeModalButton.addEventListener('click', closeModal);
    }

    // Fechar modal ao clicar fora da caixa de conteúdo
    if (editProfileModal) {
        editProfileModal.addEventListener('click', (e) => {
            if (e.target === editProfileModal) {
                closeModal();
            }
        });
    }

    // Listener para seleção de avatares pré-definidos
    predefinedAvatarOptions.forEach(option => {
        option.addEventListener('click', () => {
            // Remover seleção de todos os avatares
            predefinedAvatarOptions.forEach(opt => opt.classList.remove('selected'));
            // Adicionar seleção ao avatar clicado
            option.classList.add('selected');
            // Atualizar a pré-visualização no modal
            modalAvatarPreview.src = option.dataset.avatarUrl;
            // Armazenar a URL selecionada
            selectedAvatarUrl = option.dataset.avatarUrl;
        });
    });

    // Listener para o input de arquivo do avatar no modal
    if (avatarInput) {
        avatarInput.addEventListener('change', (event) => {
            const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                    // Exibir a imagem selecionada na pré-visualização do modal
                    if (modalAvatarPreview) modalAvatarPreview.src = e.target.result;
            };
                reader.readAsDataURL(file); // Ler o arquivo como Data URL
            }
        });
    }

    // Salvar alterações do perfil
    if (saveButton) {
        saveButton.addEventListener('click', () => {
            console.log('Save button clicked');

            const updatedData = {
                fullName: fullName.value,
                bio: userBio.value,
                // Usar a URL selecionada, se houver, senão manter a atual do UserData
                avatar: selectedAvatarUrl || UserData.getAll().avatar
            };

            console.log('Attempting to save profile with data:', updatedData);

            // Atualizar dados no UserData
            UserData.updateProfile(updatedData);

            // Verificar se os dados foram atualizados (opcional, para debug)
            const dataAfterSave = UserData.getAll();
            console.log('Current data after save attempt:', dataAfterSave);

            // Atualizar UI e fechar modal
            setTimeout(() => {
                 updateUI(UserData.getAll());
                 console.log('UI updated after save');
                 closeModal(); // Close modal after save
            }, 50); // Small delay
        });
    }

    // Listener para o botão de logout
    if (logoutButton) {
        logoutButton.addEventListener('click', (e) => {
            e.preventDefault();
            UserData.logout();
            window.location.href = 'login-subs.html';
        });
    }

    // Configurar botão de logout no header
    const headerLogoutButton = document.querySelector('.user-menu ul li:last-child a');
    if (headerLogoutButton) {
        headerLogoutButton.addEventListener('click', (e) => {
            e.preventDefault();
            UserData.logout();
            window.location.href = 'login-subs.html';
        });
    }

    // Adicionar animação ao passar o mouse sobre as conquistas
    // Note: This animation was based on translateY which might not fit the Steam style.
    // Keeping it commented for now, can be re-added/modified if desired.
    /*
    document.querySelectorAll('.achievement-card-steam-like').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
    */
});