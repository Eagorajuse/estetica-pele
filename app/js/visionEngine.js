const VisionEngine = {
    videoElement: null,
    canvasElement: null,
    stream: null,
    
    init() {
        this.videoElement = document.getElementById('camera-feed');
        this.canvasElement = document.getElementById('vision-canvas');
        this.bindEvents();
    },

    bindEvents() {
        const btnCapture = document.getElementById('btn-capture');
        if (!this.captureBound) {
            btnCapture.addEventListener('click', () => this.analyzeFrame());
            
            // Adicionar evento para quando voltar/sair da aba, desligar a câmera
            document.getElementById('btn-back-anamnesis').addEventListener('click', () => {
                this.stopCamera();
                App.navigate('anamnesis-screen');
            });
            this.captureBound = true;
        }
    },

    async startCamera() {
        try {
            this.stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'user', width: { ideal: 720 } },
                audio: false
            });
            this.videoElement.srcObject = this.stream;
            this.canvasElement.style.opacity = '0'; // Esconde o canvas inicialmente
        } catch (err) {
            console.error("Erro ao acessar a câmera: ", err);
            alert("Aviso: O navegador bloqueou a câmera ou ela não não está disponível. Para a FITEC, certifique-se de rodar em localhost ou 127.0.0.1.");
            // Falha segura: Pular para o processamento se não tiver câmera
            setTimeout(() => { this.proceedToProcessing(); }, 2000);
        }
    },

    stopCamera() {
        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
            this.stream = null;
        }
    },

    analyzeFrame() {
        if (!this.videoElement.videoWidth) return;

        // Efeito de Flash UI
        const hud = document.querySelector('.hud-overlay');
        hud.classList.add('flash-effect');
        setTimeout(() => hud.classList.remove('flash-effect'), 500);

        // Prepara o Canvas
        const width = this.videoElement.videoWidth;
        const height = this.videoElement.videoHeight;
        this.canvasElement.width = width;
        this.canvasElement.height = height;
        const ctx = this.canvasElement.getContext('2d');

        // Bate a foto (desenha o frame atual no canvas)
        ctx.drawImage(this.videoElement, 0, 0, width, height);

        // EXTRAÇÃO MATEMÁTICA DE LUMA E TEXTURA (Opção B - Filtro Tecnológico)
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;

        for (let i = 0; i < data.length; i += 4) {
            let r = data[i];
            let g = data[i+1];
            let b = data[i+2];

            // Fórmula de Luma ITU-R BT.601 (Brilho absoluto percebido)
            let luma = (r * 0.299 + g * 0.587 + b * 0.114);

            // Filtro de Alto Contraste Biométrico:
            // Regiões muito claras (brilho na pele/oleosidade) ganham tom ciano
            // Regiões normais ficam em escala de cinza profunda
            if (luma > 180) {
                data[i] = 0;       // R
                data[i+1] = 180;   // G (Ciano)
                data[i+2] = 216;   // B (Ciano)
            } else {
                // Escurecer e esverdear/azular o resto para aspecto de "Scanner de Raio-X"
                data[i] = luma * 0.1;
                data[i+1] = luma * 0.3;
                data[i+2] = luma * 0.5;
            }
        }

        // Aplica o filtro de volta
        ctx.putImageData(imageData, 0, 0);

        // Exibe o canvas mágico sobrepondo o vídeo puro
        this.canvasElement.style.opacity = '1';

        // Congela e avança
        document.getElementById('btn-capture').innerHTML = "⚙️ Processando Tensores...";
        document.getElementById('btn-capture').disabled = true;

        setTimeout(() => {
            this.proceedToProcessing();
        }, 2500);
    },

    proceedToProcessing() {
        this.stopCamera();
        document.getElementById('btn-capture').innerHTML = '<span class="icon-camera">📸</span> Escanear Face';
        document.getElementById('btn-capture').disabled = false;
        
        App.navigate('processing-screen');
        
        // Dispara o motor de regras
        setTimeout(() => {
            const diagnosis = RulesEngine.evaluate(Anamnesis.answers);
            Anamnesis.renderResult(diagnosis);
            App.navigate('result-screen');
        }, 3000);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    VisionEngine.init();
});
