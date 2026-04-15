const Anamnesis = {
    currentQuestion: 1,
    totalQuestions: 3,
    answers: {},

    init() {
        this.currentQuestion = 1;
        this.updateView();
        this.bindEvents();
    },

    bindEvents() {
        const nextBtn = document.getElementById('btn-next-question');
        const prevBtn = document.getElementById('btn-prev-question');
        const submitBtn = document.getElementById('btn-submit-form');

        // Only bind once to avoid duplicate listeners if visited multiple times
        if (!this.eventsBound) {
            nextBtn.addEventListener('click', () => this.next());
            prevBtn.addEventListener('click', () => this.prev());
            submitBtn.addEventListener('click', () => this.submit());
            
            // Listen to radio changes to enable next button automatically
            document.querySelectorAll('input[type="radio"]').forEach(radio => {
                radio.addEventListener('change', () => {
                    // Could auto-advance here if desired
                });
            });

            this.eventsBound = true;
        }
    },

    updateView() {
        // Show correct question card
        document.querySelectorAll('.question-card').forEach((card, index) => {
            if (index + 1 === this.currentQuestion) {
                card.classList.add('active');
            } else {
                card.classList.remove('active');
            }
        });

        // Update Progress Bar
        const progress = (this.currentQuestion / this.totalQuestions) * 100;
        document.getElementById('form-progress').style.width = `${progress}%`;

        // Buttons state
        document.getElementById('btn-prev-question').disabled = this.currentQuestion === 1;

        if (this.currentQuestion === this.totalQuestions) {
            document.getElementById('btn-next-question').style.display = 'none';
            document.getElementById('btn-submit-form').style.display = 'block';
        } else {
            document.getElementById('btn-next-question').style.display = 'block';
            document.getElementById('btn-submit-form').style.display = 'none';
        }
    },

    next() {
        if (this.currentQuestion < this.totalQuestions) {
            this.currentQuestion++;
            this.updateView();
        }
    },

    prev() {
        if (this.currentQuestion > 1) {
            this.currentQuestion--;
            this.updateView();
        }
    },

    submit() {
        // Coletar dados
        const form = document.getElementById('anamnesis-form');
        const formData = new FormData(form);
        
        this.answers = {
            oiliness: formData.get('oiliness') || 'normal',
            acne: formData.get('acne') || 'nenhuma',
            sensitivity: formData.get('sensitivity') || 'nao'
        };

        // Save answers but do NOT evaluate yet.
        // Go to Camera screen for CV step
        App.navigate('camera-screen');
        VisionEngine.startCamera();
    },

    renderResult(diagnosis) {
        document.getElementById('skin-type-badge').innerHTML = `
            <h2>${diagnosis.skinType}</h2>
            <span>Grau de Acne: ${diagnosis.acneLevel}</span>
        `;

        if (diagnosis.safeFailTriggered) {
            document.getElementById('safe-fail-alert').style.display = 'block';
        } else {
            document.getElementById('safe-fail-alert').style.display = 'none';
        }

        const routineList = document.getElementById('routine-list');
        routineList.innerHTML = '';
        diagnosis.recommendations.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            routineList.appendChild(li);
        });
    }
};
