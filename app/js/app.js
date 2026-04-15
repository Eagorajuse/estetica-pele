const App = {
    currentView: 'splash-screen',
    chartInstance: null,
    currentClient: null, // Guardará os dados do paciente avaliado

    init() {
        // Splash screen timeout
        setTimeout(() => {
            if (Auth.isLoggedIn()) {
                this.navigate('dashboard-screen');
            } else {
                this.navigate('login-screen');
            }
        }, 2000);

        this.bindEvents();
    },

    navigate(viewId) {
        // Hide all views
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });

        // Show target
        const target = document.getElementById(viewId);
        if(target) {
            target.classList.add('active');
            this.currentView = viewId;
        }

        // Trigger specific init code per view
        if(viewId === 'dashboard-screen') {
            this.renderDashboard();
        }
        if(viewId === 'anamnesis-screen') {
            Anamnesis.init();
        }
    },

    bindEvents() {
        // Navigation & Auth (O Aluno)
        const btnLogin = document.getElementById('btn-login');
        if (btnLogin) {
            btnLogin.addEventListener('click', () => {
                const name = document.getElementById('auth-name').value;
                const email = document.getElementById('auth-email').value;
                
                if(!name || !email) {
                    alert("Aviso: Por favor insira os dados para logar/cadastrar.");
                    return;
                }
                
                if (!Auth.login(email)) {
                    Auth.register(name, email); // Registra se não achar o email
                }
                this.navigate('dashboard-screen');
            });
        }

        const btnLogout = document.getElementById('btn-logout');
        if (btnLogout) {
            btnLogout.addEventListener('click', () => {
                Auth.logout();
                this.navigate('login-screen');
            });
        }

        // --- Fluxo de Cadastro de Cliente ---
        const btnStart = document.getElementById('btn-start');
        if (btnStart) {
            btnStart.addEventListener('click', () => {
                document.getElementById('client-form').reset();
                this.navigate('client-info-screen');
            });
        }

        const btnBackDashboard = document.getElementById('btn-back-dashboard');
        if(btnBackDashboard) {
            btnBackDashboard.addEventListener('click', () => {
                this.navigate('dashboard-screen');
            });
        }

        const btnSubmitClient = document.getElementById('btn-submit-client');
        if(btnSubmitClient) {
            btnSubmitClient.addEventListener('click', () => {
                const name = document.getElementById('client-name').value;
                const age = document.getElementById('client-age').value;
                const complaint = document.getElementById('client-complaint').value;

                if(!name || !age || !complaint) {
                    alert("Preencha os dados do cliente (Nome, Idade e Queixa) para gerar o laudo corretamente.");
                    return;
                }

                // Salva o cliente ativo
                this.currentClient = {
                    name: name,
                    age: age,
                    phone: document.getElementById('client-phone').value || "Não informado",
                    complaint: complaint
                };

                this.navigate('anamnesis-screen');
            });
        }

        // --- Navigation Geral ---
        const btnBackHome = document.getElementById('btn-back-home');
        if (btnBackHome) {
            btnBackHome.addEventListener('click', () => {
                this.navigate('client-info-screen'); // Volta do form de anamnese pro cadastro
            });
        }

        const btnBackStart = document.getElementById('btn-back-start');
        if (btnBackStart) {
            btnBackStart.addEventListener('click', () => {
                this.navigate('dashboard-screen');
            });
        }

        // --- Laudo Oficial ---
        const btnLaudo = document.getElementById('btn-print-laudo');
        if (btnLaudo) {
            btnLaudo.addEventListener('click', () => {
                this.generateLaudo();
            });
        }

        // --- Feedback Flow ---
        const btnGotoFeedback = document.getElementById('btn-goto-feedback');
        if(btnGotoFeedback) {
            btnGotoFeedback.addEventListener('click', () => {
                // Reseta estrelas visualmente
                document.querySelectorAll('.star-rating span').forEach(s => s.classList.remove('active'));
                document.getElementById('feedback-comments').value = "";
                this.navigate('feedback-screen');
            });
        }

        const btnSubmitFeedback = document.getElementById('btn-submit-feedback');
        if(btnSubmitFeedback) {
            btnSubmitFeedback.addEventListener('click', () => {
                // Mock de submissão do feedback
                alert("Obrigado! A avaliação do paciente ajuda a treinar ainda mais a Inteligência Artificial do PeleMap!");
                
                // Reinicia para o próximo cliente
                document.getElementById('anamnesis-form').reset();
                this.currentClient = null;
                this.navigate('dashboard-screen');
            });
        }

        // Star rating logic
        document.querySelectorAll('.star-rating').forEach(ratingGroups => {
            const stars = ratingGroups.querySelectorAll('span');
            stars.forEach(star => {
                star.addEventListener('click', (e) => {
                    const value = parseInt(e.target.getAttribute('data-value'));
                    stars.forEach(s => {
                        if(parseInt(s.getAttribute('data-value')) <= value) {
                            s.classList.add('active');
                            s.style.color = "var(--color-accent)";
                        } else {
                            s.classList.remove('active');
                            s.style.color = "rgba(255,255,255,0.2)";
                        }
                    });
                });
            });
        });
    },

    renderDashboard() {
        const user = Auth.currentUser;
        document.getElementById('user-display-name').textContent = user ? user.name : "Paciente";

        // Gera dados simulados do gráfico para 7 dias, puxando o "engagement count" pro final
        const base = user ? user.evaluationsCount : 1;
        const data = [base, base+2, base+1, base+4, base+3, base+6, base+7]; // Otimista mock
        const labels = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

        const ctx = document.getElementById('engagementChart').getContext('2d');
        
        // Destrói o chart antigo se existir
        if (this.chartInstance) {
            this.chartInstance.destroy();
        }

        // Cria o Gráfico
        this.chartInstance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Acessos / Cuidados',
                    data: data,
                    borderColor: '#00b4d8',
                    backgroundColor: 'rgba(0, 180, 216, 0.2)',
                    borderWidth: 3,
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#e0e1dd',
                    pointBorderColor: '#0a1128',
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { display: false } },
                scales: {
                    y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8'} },
                    x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8'} }
                }
            }
        });
    },

    generateLaudo() {
        // Preenche as variáveis invisíveis na div #print-laudo
        // Usa `this.currentClient` em vez do usuário logado (que é o técnico)
        if(this.currentClient) {
            document.getElementById('laudo-nome').textContent = this.currentClient.name.toUpperCase();
            document.getElementById('laudo-idade').textContent = this.currentClient.age;
            document.getElementById('laudo-telefone').textContent = this.currentClient.phone;
            document.getElementById('laudo-queixa').textContent = this.currentClient.complaint;
        } else {
            document.getElementById('laudo-nome').textContent = "PACIENTE DESCONHECIDO";
        }
        
        const today = new Date();
        document.getElementById('laudo-data').textContent = today.toLocaleDateString('pt-BR');

        // Extrai diagnóstico e UI
        const badgeHTML = document.getElementById('skin-type-badge').innerHTML;
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = badgeHTML;
        
        try {
            document.getElementById('laudo-biotipo').textContent = tempDiv.querySelector('h2').textContent;
            document.getElementById('laudo-acne').textContent = tempDiv.querySelector('span').textContent;
        } catch(e) { }

        // Alert
        const isAlerting = document.getElementById('safe-fail-alert').style.display !== 'none';
        document.getElementById('laudo-encaminhamento').style.display = isAlerting ? 'block' : 'none';

        // Routine
        const routineListDOM = document.getElementById('routine-list').cloneNode(true);
        document.getElementById('laudo-routine-list').innerHTML = routineListDOM.innerHTML;

        // Comanda a impressão do Windows/Browser
        window.print();
    }
};

document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
