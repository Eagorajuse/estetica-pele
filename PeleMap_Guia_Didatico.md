# Guia Didático e Arquitetural: O Sistema PeleMap MVP 4.0 📚
*(Material Pedagógico oficial para os Alunos de Estética do Colégio Estadual Prof.ª A. A. C. Do Prado)*

---

## 1. Visão Geral: O que Construímos?

O aplicativo **PeleMap** que vocês têm em mãos não é apenas um questionário digital. Ele é um projeto de **Saúde Baseada em Dados (Healtchare Tech)** e um protótipo viável (*MVP* - Minimum Viable Product) de Biometria Preditiva. 

### O "Porquê" dessa ferramenta (O Propósito):
Diariamente, milhões de brasileiros testam produtos esfoliantes ou ácidos (AHA/BHA) baseados em recomendações leigas, engatilhando graus inflamatórios (rosácea, acne piorada) sem nem saberem que suas peles eram incompatíveis. 
O **Propósito do PeleMap** é colocar a tecnologia de triagem profissional no celular dos cidadãos, servindo como a **Primeira Barreira de Contenção**. Um escudo preventivo que analisa, cruza dados e, se o risco for algo clínico grave, exibe uma "Bandeira Vermelha" impedindo danos, antes do paciente tentar usar ácidos agressivos na orelhada e o direcionando para um Dermatologista parceiro ou clínico.

---

## 2. As Fundações: Tecnologias Usadas

No mundo atual de programação, existem muitas ferramentas pesadas que "fazem o site por você", como criadores de site (Wix) e bancos de dados em nuvem caríssimos da Amazon AWS.
Mas para um projeto de Cientistas Jovens da **FITEC**, por que nós abrimos mão de sistemas famosos e fizemos ele "Na Raça", usando apenas:

* **1. HTML5 (Estrutura Básica):** Serve como o esqueleto que sustenta e organiza os títulos, lações, vídeos da Câmera.
* **2. CSS3 Puro e Glassmorphism (Estilo):** Usar CSS moderno com efeitos de "Vidro fosco" dá um ar tecnológico sem exigir download de bibliotecas imensas que fariam o App engasgar no modelo offline da Feira.
* **3. Vanilla JavaScript (O Cérebro):** O JS natural. Sem React, sem Vue. JS puro permite execução de rotinas à 60 frames por segundo e não consome memória do sistema em excesso.
* **4. Ausência de Banco de Dados de Nuvem:** Nós usamos `localStorage`, que é "o banco do próprio navegador". Assim você pode levar seu Notebook ou Tablet para qualque feira e, sem gastar 1 centavo de plano de dados ou internet Wi-Fi, o projeto irá registrar Logins, Pacientes e gerar PDF perfeitamente. Um projeto financeiramente viável é amado pelos avaliadores!

---

## 3. O Fluxo Lógico (Como Explicar Para o Juiz da Feira na Bancada)

Para apresentar no evento, mostre ao Juiz passo-a-passo. Diga: "Nós dividimos a Inteligência em 5 camadas independentes (Flows)".
São eles:
1. **Security & Dash Layer:** (Camada de Início -> `auth.js`) - O paciente só avança quando é identificado pra garantir a integridade do Laudo. Mostre o Relatório *Chart.js* ressaltando a Gamificação e Continuidade de Cuidado.
2. **Clinical Layer / Triagem:** (Camada de Anamnese Humana -> `anamnesis.js`)- Como todo bom profissional de estética, conversamos antes com o paciente! Obtemos as sensações e queixas textuais.
3. **Biometric Matrix Layer:** (Visão Computacional Automática -> `visionEngine.js`) - Usamos a câmera nativa e cruzamos os cálculos da matriz óptica. (Veja a explicação da Matemática da Câmera mais abaixo!)
4. **Brain / Motor de Regras:** (`rulesEngine.js`) - Quando as informações chegam juntas, o motor avalia a gravidade. Se a pontuação de Acne for "Severa" E "Alta Sensibilidade", temos um Alerta **"Safe-Fail"** onde o programa avisa: *Este aplicativo niega prescrição e encaminha.*
5. **Output de Laudos:** - (Exportação CSS) - Como não podemos imprimir 50 folhas soltas num papelzinho amador, a aba injeta o nome, contatos e o Brasão do Colégio numa folha A4 virtual baseada em regras da ABNT técnica (que pode ser impressa em PDF com apenas clique do usuário final!). Após emitir o paciente pode classificar o atendimento via `feedback rating`.

---

## 4. Estudo de Caso Avançado: A Matemática da "Inteligência" (A Câmera Ciano)

### Por que e como o Scanner de Rosto Funciona? Se me perguntarem, o que digo?
Para a Visão Computacional de "Verificação de Poros/Oleosidade", nosso JavaScript não brincou em serviço:
- Inicialmente o HTML capta a `navigator.mediaDevices.getUserMedia()`, ou seja, ativamos a webcam como faria uma selfie normal de vídeo do celular.
- Mas o código vai congelar 1 Quadro. Esse quadro da foto é convertido pelo JS em uma **Matriz de Pixels Brutos**, uma tabela com Milhares de quadradinhos azuis, vermelhos e verdes.

**A Fórmula Matemática Ciano (Luma Extraction BT.601):**
Nós usamos álgebra na foto. Analisamos pixel-a-pixel procurando pelas áreas da pele do paciente que têm "alta explosão de reflexo das luzes". Um rosto excessivamente oleoso e inflamado possui altos picos elétricos nos valores visuais de reflexividade.
O sistema lê matematicamente: `Luma = R * 0.299 + G * 0.587 + B * 0.114`.
Se o Luma do paciente for muito alto, ou seja, tem áreas brilhando (indicando hiperplasia com sebo acumulado na face), o app altera **cor natural do pixel** para Azul Escuro com bordas **CIANO FLUORESCENTE** e pinta a tela ao vivo, parecendo um verdadeiro escâner a laser do futuro.

Explicar isso na feira (A manipulação matricial visual do Canvas-2D, sem bibliotecas dependentes externas e sem requisições HTTPs pesadas!) renderá aos alunos de estética do estado do Paraná extrema autoridade técnica sobre desenvolvedores gigantes do eixo e-Health! 

---

## 5. Como Estudar e Evoluir
Para expandir o conhecimento, sugerimos o seguinte exercício para os alunos técnicos:
- Abram o arquivo central de rotas (`app.js`) com um bloco de notas. Vejam lá como é fácil trocar os nomes dos Botões (O "btn-start" etc) ou brincar com os gráficos.
- Estudem os tratamentos que inserimos e a regra do `"Safe-Fail"`. O coração da Inovação Científica hoje não é dar a pílula pra qualquer pessoa: É justamente saber dizer as pessoas quem NÃO deveriam tomar a pílula sob nenhuma forma por inteligência preventiva.
