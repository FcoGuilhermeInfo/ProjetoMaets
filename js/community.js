// Placeholder for community page JavaScript
// Add your community and chat related JS functions here

document.addEventListener('DOMContentLoaded', () => {
    console.log('Community page script loaded and DOM fully parsed.');

    // Get current user's name from user-data.js (with fallback)
    const currentUser = typeof UserData !== 'undefined' ? UserData.getAll() : { fullName: 'Usuário Anônimo' };
    const currentUserName = currentUser.fullName || 'Usuário Anônimo';

    // --- Dados Padrão (Usado se localStorage estiver vazio) ---
    const defaultCommunityData = {
        activityFeed: [
            {
                author: 'Fernando_Gamer',
                content: 'Acabou de desbloquear uma nova conquista no Aventura Épica!',
                meta: '15 curtidas | 3 comentários',
                comments: [
                    { author: 'Ana_Exploradora', text: 'Parabéns, Fernando!' },
                    { author: 'Carlos_Guia', text: 'Boa! Qual conquista foi?' }
                ]
            },
            {
                author: 'Ana_Exploradora',
                content: 'Procurando por um grupo para explorar a nova área do Mundo Aberto.',
                meta: '22 curtidas | 8 comentários',
                comments: [
                    { author: 'Fernando_Gamer', text: 'Eu topo! Que horas?' },
                    { author: 'Beatriz_Artist', text: 'Parece divertido!' }
                ]
            },
            {
                author: 'Carlos_Guia',
                content: 'Publiquei um novo guia sobre como otimizar seu desempenho no Speed Rush.',
                meta: '35 curtidas | 12 comentários',
                 comments: [
                    { author: 'Usuário 1', text: 'Ótimo guia, ajudou muito!' },
                    { author: 'Usuário 2', text: 'Vou conferir!' }
                ]
            },
            {
                author: 'Beatriz_Artist',
                content: 'Compartilhei minha nova arte na seção de capturas de tela. Confira!',
                meta: '18 curtidas | 5 comentários',
                 comments: [
                    { author: 'Usuário 3', text: 'Arte incrível!' },
                ]
            },
        ],
        discussions: [
            { title: 'Qual seu jogo MAETS favorito e por quê?', meta: 'Iniciado por Admin_MAETS | 75 respostas' },
            { title: 'Sugestões para a próxima atualização da plataforma', meta: 'Iniciado por ComunidadeMAETS | 210 respostas' },
            { title: 'Precisa de ajuda com um chefe difícil no Guardiões da Fantasia?', meta: 'Iniciado por AjudaGamer | 40 respostas' },
        ],
        guides: [
            { title: 'Guia Completo para Iniciantes em Aventura Épica', meta: 'Por Pedro_Aventureiro | 1500 visualizações' },
            { title: 'Estratégias Avançadas para o Modo Ranqueado no Speed Rush', meta: 'Por MestreVelocidade | 3200 visualizações' },
             { title: 'Todos os Segredos Escondidos em Mundo Aberto', meta: 'Por ExploradorDedicado | 850 visualizações' },
        ],
        onlineUsers: [
            'Fernando_Gamer', 'Ana_Exploradora', 'Carlos_Guia', 'Beatriz_Artist', 'Lucas_Play', 'Sofia_Code', 'Rafa_Streamer'
        ]
    };

    // --- Load data from localStorage or use default ---
    let communityData = defaultCommunityData; // Initialize with default
    const savedData = localStorage.getItem('userData');
    if (savedData) {
        try {
            const userData = JSON.parse(savedData);
            // Preserve user data and only update community-related fields
            communityData = {
                ...defaultCommunityData,
                activityFeed: userData.activityFeed || defaultCommunityData.activityFeed,
                discussions: userData.discussions || defaultCommunityData.discussions,
                guides: userData.guides || defaultCommunityData.guides,
                onlineUsers: userData.onlineUsers || defaultCommunityData.onlineUsers
            };
            // Ensure comments arrays exist if not present in saved data
            communityData.activityFeed = communityData.activityFeed.map(post => ({...post, comments: post.comments || []}));
            console.log('Community data loaded from localStorage.', communityData);
        } catch (e) {
            console.error('Failed to parse community data from localStorage:', e);
            communityData = defaultCommunityData; // Fallback to default on error
        }
    } else {
        console.log('No community data in localStorage, using default.');
    }

    // --- Save data to localStorage ---
    function saveCommunityData() {
        try {
            const currentUserData = UserData.getAll();
            // Preserve user data and only update community-related fields
            const updatedUserData = {
                ...currentUserData,
                activityFeed: communityData.activityFeed,
                discussions: communityData.discussions,
                guides: communityData.guides,
                onlineUsers: communityData.onlineUsers
            };
            localStorage.setItem('userData', JSON.stringify(updatedUserData));
            console.log('Community data saved to localStorage.');
        } catch (e) {
            console.error('Failed to save community data to localStorage:', e);
        }
    }

    // --- Element References (for modals/forms) ---
    const newDebateButton = document.getElementById('new-debate-button');
    const newDebateModal = document.getElementById('new-debate-modal');
    const closeModalButton = newDebateModal ? newDebateModal.querySelector('.close-button') : null;
    const newDebateForm = document.getElementById('new-debate-form');
    const debateTitleInput = document.getElementById('debate-title');
    const debateContentInput = document.getElementById('debate-content');

    // --- Modal Control Functions ---
    function openModal() {
        if (newDebateModal) {
            newDebateModal.style.display = 'flex';
        }
    }

    function closeModal() {
         if (newDebateModal) {
            newDebateModal.style.display = 'none';
             // Optional: Reset form when closing
             if (newDebateForm) {
                 newDebateForm.reset();
             }
        }
    }

    // --- Ensure modal is hidden on load (safeguard) ---
    if (newDebateModal) {
        newDebateModal.style.display = 'none';
    }

    // --- Event Listeners for New Debate Modal ---
    if (newDebateButton) {
        newDebateButton.addEventListener('click', (event) => {
             event.stopPropagation(); // Stop event propagation
             event.stopImmediatePropagation(); // Stop other listeners on this element as well
             openModal();
        });
    }

    if (closeModalButton) {
        closeModalButton.addEventListener('click', closeModal);
    }

    // Close modal if clicking outside the modal content
    if (newDebateModal) {
        newDebateModal.addEventListener('click', (event) => {
            if (event.target === newDebateModal) {
                closeModal();
            }
        });
    }


    // --- Rendering Functions ---

    function renderActivityFeed(activities) {
        const feedContainer = document.getElementById('activity-feed-content');
        if (!feedContainer) return;

        // Clear existing content instead of replacing the element
        feedContainer.innerHTML = '';


        activities.forEach((activity, index) => {
            const postElement = document.createElement('div');
            postElement.classList.add('activity-post');
            // Store the index to easily reference the data later for comments
            postElement.dataset.index = index;

            let commentsHtml = '';
            if (activity.comments && activity.comments.length > 0) {
                let individualCommentsHtml = '';
                activity.comments.forEach(comment => {
                    individualCommentsHtml += `
                        <div class="comment">
                            <span class="comment-author">${comment.author}</span>: <span class="comment-text">${comment.text}</span>
                        </div>`;
                });
                 commentsHtml = `
                    <div class="comments-list">
                        ${individualCommentsHtml}
                    </div>`;
            }

            postElement.innerHTML = `
                <div class="post-author">${activity.author}</div>
                <div class="post-content">${activity.content}</div>
                <div class="post-meta">${activity.meta}</div>
                <div class="comments-section">
                    ${commentsHtml}
                    <form class="add-comment-form">
                        <input type="text" placeholder="Adicionar um comentário..." class="comment-input" required>
                        <button type="submit" class="comment-button">Comentar</button>
                    </form>
                </div>
            `;
             // Append to the feedContainer
            feedContainer.appendChild(postElement);
        });

         // Add event listeners for comment forms using event delegation on the feedContainer
         // Ensure this listener is only added once after DOMContentLoaded
         // (Check if a flag is needed if renderActivityFeed can be called multiple times outside init)
         // For now, assuming renderActivityFeed is primarily called on initial load.
         // If it's called elsewhere to update, the listener would need to be removed/re-added or attached to a static ancestor.

    }

    // Re-attach event listeners using delegation after DOM is ready
    // Using a static ancestor like document.body to ensure listeners persist across DOM changes in feedContainer
    document.body.addEventListener('submit', (event) => {
        const targetForm = event.target;
        if (targetForm.classList.contains('add-comment-form')) {
            event.preventDefault();
            event.stopPropagation(); // Stop event propagation
            event.stopImmediatePropagation(); // Stop other listeners on this element

            const commentInput = targetForm.querySelector('.comment-input');
            const commentText = commentInput ? commentInput.value : '';
            const postElement = targetForm.closest('.activity-post');
            const postIndex = postElement ? parseInt(postElement.dataset.index) : -1;

            if (commentText && postIndex !== -1) {
                const newComment = {
                    author: currentUserName, // Use the current user's name
                    text: commentText
                };

                // Add the new comment to the data
                if (!communityData.activityFeed[postIndex].comments) {
                    communityData.activityFeed[postIndex].comments = [];
                }
                communityData.activityFeed[postIndex].comments.push(newComment);

                // Re-render the activity feed to show the new comment
                renderActivityFeed(communityData.activityFeed);

                // --- Save updated data to localStorage ---
                saveCommunityData();

                console.log('Novo comentário adicionado (simulado):', newComment);
            }
        }
    });

    document.body.addEventListener('click', (event) => {
        const targetButton = event.target;
        // Check if the clicked element or its parent is the comment button
        if (targetButton.classList.contains('comment-button') || targetButton.closest('.comment-button')) {
             event.stopPropagation(); // Prevent the click from potentially bubbling up
             event.stopImmediatePropagation(); // Stop other listeners on this element
            // The form's submit event will handle the comment logic
        }
    });


    function renderDiscussions(discussions) {
        const discussionsContainer = document.getElementById('discussions-content');
         if (!discussionsContainer) return;

        discussionsContainer.innerHTML = ''; // Limpar placeholders existentes

        discussions.forEach(thread => {
            const threadElement = document.createElement('div');
            threadElement.classList.add('discussion-thread');
             // Add cursor pointer and make it feel clickable via CSS
            threadElement.innerHTML = `
                <div class="thread-title">${thread.title}</div>
                <div class="thread-meta">${thread.meta}</div>
            `;
            discussionsContainer.appendChild(threadElement);
        });
    }

     function renderGuides(guides) {
        const guidesContainer = document.getElementById('guides-content');
        if (!guidesContainer) return;

        guidesContainer.innerHTML = ''; // Limpar placeholders existentes

        guides.forEach(guide => {
            const guideElement = document.createElement('div');
            guideElement.classList.add('guide-item');
            // Add cursor pointer and make it feel clickable via CSS
            guideElement.innerHTML = `
                <div class="guide-title">${guide.title}</div>
                <div class="guide-meta">${guide.meta}</div>
            `;
            guidesContainer.appendChild(guideElement);
        });
    }

    function renderOnlineUsers(users) {
        const onlineUsersList = document.getElementById('online-users-list');
         if (!onlineUsersList) return;

        onlineUsersList.innerHTML = ''; // Limpar placeholders existentes

        users.forEach(user => {
            const userElement = document.createElement('div');
            userElement.classList.add('online-user');
            userElement.textContent = user;
            onlineUsersList.appendChild(userElement);
        });
    }

    // --- Initial Render ---
    renderActivityFeed(communityData.activityFeed);
    renderDiscussions(communityData.discussions);
    renderGuides(communityData.guides);
    renderOnlineUsers(communityData.onlineUsers);

    // --- Form Submission Handling (New Debate Modal) ---
    if (newDebateForm) {
        newDebateForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevent actual form submission
            event.stopPropagation(); // Stop event propagation
            event.stopImmediatePropagation(); // Stop other listeners on this element

            const title = debateTitleInput ? debateTitleInput.value : '';
            const content = debateContentInput ? debateContentInput.value : '';

            if (title && content) {
                // Simulate creating a new debate object
                const newDebate = {
                    title: title,
                    meta: `Iniciado por ${currentUserName} | 0 respostas` // Use current user's name
                };

                // Add the new debate to the beginning of the discussions array
                communityData.discussions.unshift(newDebate);

                // Re-render the discussions list
                renderDiscussions(communityData.discussions);

                // Clear the form and close the modal
                newDebateForm.reset();
                closeModal();

                // --- Save updated data to localStorage ---
                saveCommunityData();

                console.log('Novo debate publicado (simulado):', newDebate);

            } else {
                alert('Por favor, preencha o título e o conteúdo do debate.');
            }
        });
    }


}); 