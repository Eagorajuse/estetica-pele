const Auth = {
    currentUser: null,

    init() {
        const saved = localStorage.getItem('pelemap_user');
        if (saved) {
            this.currentUser = JSON.parse(saved);
        }
    },

    register(name, email) {
        this.currentUser = {
            name: name,
            email: email,
            registeredAt: new Date().toISOString(),
            evaluationsCount: 1 // Começa com pelo menos 1 de engajamento base para simulação
        };
        localStorage.setItem('pelemap_user', JSON.stringify(this.currentUser));
    },

    login(email) {
        // Como é uma simulação, vamos apenas fingir que o login deu certo se o email bater ou criar um novo
        const saved = localStorage.getItem('pelemap_user');
        if (saved) {
            const user = JSON.parse(saved);
            if (user.email === email) {
                this.currentUser = user;
                this.currentUser.evaluationsCount += 1; // Soma 1 no engajamento por logar
                localStorage.setItem('pelemap_user', JSON.stringify(this.currentUser));
                return true;
            }
        }
        return false; // Vai forçar a fazer registro
    },

    logout() {
        this.currentUser = null;
        localStorage.removeItem('pelemap_user');
    },

    isLoggedIn() {
        return this.currentUser !== null;
    }
};

document.addEventListener('DOMContentLoaded', () => {
    Auth.init();
});
