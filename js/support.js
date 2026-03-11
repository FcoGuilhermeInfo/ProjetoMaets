document.addEventListener('DOMContentLoaded', function() {
    // Verificar autenticação
    const userData = JSON.parse(localStorage.getItem('userData'));
    const currentPage = window.location.pathname;

    // Se não estiver na página de login e não houver usuário, redireciona para login
    if (!userData || !userData.isLoggedIn) {
        window.location.href = 'login-subs.html';
        return;
    }

    // Se estiver na página de login e houver usuário, redireciona para a biblioteca
    if (userData && userData.isLoggedIn && currentPage.includes('login-subs.html')) {
        window.location.href = 'library.html';
        return;
    }

    // Atualizar informações do usuário no cabeçalho
    if (userData) {
        document.getElementById('header-avatar').src = userData.avatar;
        const usernameElement = document.querySelector('.user-info .username');
        usernameElement.textContent = userData.fullName;
        usernameElement.style.color = '#ff4444'; // Forçar a cor vermelha diretamente via JS
        document.querySelector('.user-info .balance').textContent = userData.balance;
    }

    // Dados de exemplo dos tickets (em um sistema real, isso viria de um servidor)
    let tickets = [
        {
            id: 1,
            subject: 'Problema com instalação do jogo',
            category: 'technical',
            status: 'open',
            priority: 'high',
            createdAt: '2024-03-15T10:30:00',
            lastUpdate: '2024-03-15T10:30:00',
            messages: [
                {
                    sender: 'user',
                    content: 'Não consigo instalar o jogo Enchanted Glade. O instalador trava na metade.',
                    timestamp: '2024-03-15T10:30:00'
                },
                {
                    sender: 'support',
                    content: 'Olá! Vamos tentar algumas soluções. Primeiro, verifique se seu computador atende aos requisitos mínimos do jogo.',
                    timestamp: '2024-03-15T11:00:00'
                }
            ]
        },
        {
            id: 2,
            subject: 'Dúvida sobre reembolso',
            category: 'payment',
            status: 'pending',
            priority: 'medium',
            createdAt: '2024-03-14T15:45:00',
            lastUpdate: '2024-03-14T16:20:00',
            messages: [
                {
                    sender: 'user',
                    content: 'Gostaria de solicitar um reembolso do jogo Speed Rush. Comprei ontem e não está funcionando no meu computador.',
                    timestamp: '2024-03-14T15:45:00'
                }
            ]
        }
    ];

    // Elementos do DOM
    const ticketsList = document.querySelector('.tickets-list');
    const newTicketBtn = document.querySelector('.new-ticket-btn');
    const newTicketModal = document.getElementById('newTicketModal');
    const newTicketForm = document.getElementById('newTicketForm');
    const closeModalBtn = document.querySelector('.close-modal');
    const cancelBtn = document.querySelector('.cancel-btn');
    const faqItems = document.querySelectorAll('.faq-item');

    // Renderizar tickets
    function renderTickets() {
        ticketsList.innerHTML = '';

        tickets.forEach(ticket => {
            const ticketElement = document.createElement('div');
            ticketElement.className = 'ticket-item';
            ticketElement.innerHTML = `
                <div class="ticket-header">
                    <h3 class="ticket-title">${ticket.subject}</h3>
                    <span class="ticket-status ${ticket.status}">${getStatusText(ticket.status)}</span>
                </div>
                <div class="ticket-meta">
                    <span>Categoria: ${getCategoryText(ticket.category)}</span>
                    <span>Prioridade: ${getPriorityText(ticket.priority)}</span>
                    <span>Última atualização: ${formatDate(ticket.lastUpdate)}</span>
                </div>
            `;

            // Adicionar evento de clique para abrir o ticket
            ticketElement.addEventListener('click', () => {
                openTicket(ticket);
            });

            ticketsList.appendChild(ticketElement);
        });
    }

    // Abrir ticket
    function openTicket(ticket) {
        // Aqui você pode implementar a lógica para abrir o ticket em uma nova página ou modal
        console.log('Abrindo ticket:', ticket);
        alert(`Abrindo ticket: ${ticket.subject}\n\nMensagens:\n${ticket.messages.map(m => 
            `${m.sender === 'user' ? 'Você' : 'Suporte'}: ${m.content}`
        ).join('\n')}`);
    }

    // Abrir modal de novo ticket
    newTicketBtn.addEventListener('click', () => {
        newTicketModal.style.display = 'block';
    });

    // Fechar modal
    function closeModalFunc() {
        newTicketModal.style.display = 'none';
        newTicketForm.reset();
    }

    closeModalBtn.addEventListener('click', closeModalFunc);
    cancelBtn.addEventListener('click', closeModalFunc);

    // Fechar modal ao clicar fora
    window.addEventListener('click', (e) => {
        if (e.target === newTicketModal) {
            closeModalFunc();
        }
    });

    // Enviar novo ticket
    newTicketForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const newTicket = {
            id: tickets.length + 1,
            subject: document.getElementById('ticketSubject').value,
            category: document.getElementById('ticketCategory').value,
            status: 'open',
            priority: document.getElementById('ticketPriority').value,
            createdAt: new Date().toISOString(),
            lastUpdate: new Date().toISOString(),
            messages: [
                {
                    sender: 'user',
                    content: document.getElementById('ticketDescription').value,
                    timestamp: new Date().toISOString()
                }
            ]
        };

        tickets.unshift(newTicket);
        renderTickets();
        closeModalFunc();
    });

    // Funcionalidade do FAQ
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        question.addEventListener('click', () => {
            const isOpen = answer.style.maxHeight;
            
            // Close all other answers
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                    otherItem.querySelector('.faq-question i').className = 'fas fa-chevron-down';
                }
            });
            
            // Toggle current answer
            if (isOpen) {
                answer.style.maxHeight = null;
                question.querySelector('i').className = 'fas fa-chevron-down';
            } else {
                answer.style.maxHeight = answer.scrollHeight + 'px';
                question.querySelector('i').className = 'fas fa-chevron-up';
            }
        });
    });

    // Funções auxiliares
    function getStatusText(status) {
        const statusMap = {
            'open': 'Aberto',
            'pending': 'Em andamento',
            'closed': 'Fechado'
        };
        return statusMap[status] || status;
    }

    function getCategoryText(category) {
        const categoryMap = {
            'technical': 'Problemas Técnicos',
            'account': 'Conta e Segurança',
            'payment': 'Pagamentos e Reembolsos',
            'game': 'Problemas com Jogos',
            'other': 'Outros'
        };
        return categoryMap[category] || category;
    }

    function getPriorityText(priority) {
        const priorityMap = {
            'low': 'Baixa',
            'medium': 'Média',
            'high': 'Alta'
        };
        return priorityMap[priority] || priority;
    }

    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', function(e) {
        e.preventDefault();
        if (window.UserData) {
            window.UserData.logout();
        }
        window.location.href = 'login-subs.html';
    });

    // Renderizar tickets inicialmente
    renderTickets();
}); 