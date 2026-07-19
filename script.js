const formContainer = document.getElementById('formContainer');
const formContent = document.getElementById('formContent');
const progressFill = document.getElementById('progressFill');

const leadData = {}; // Armazena as respostas
const history = []; // Guarda o histórico de passos para a função "voltar"
let currentStepId = null;

// --- Funções de Geração de HTML ---

function createStepHTML(stepId, question) {
    const title = question.title.replace('{nome}', (leadData.nome || '').split(' ')[0]);
    let contentHTML = `<h2>${title}</h2><p class="subtitle">${question.subtitle}</p>`;

    switch (question.type) {
        case 'text':
            contentHTML += `<input type="text" id="${question.key}" placeholder="${question.placeholder}">`;
            contentHTML += `<button class="btn-primary" data-action="next-text" data-next="${question.next}">Próximo</button>`;
            break;
        case 'choice':
            const btnContainer = question.options.map(opt => 
                `<button class="btn-primary" data-action="choice" data-value="${opt.value}" data-next="${opt.next}">${opt.text}</button>`
            ).join('');
            contentHTML += `<div class="btn-container">${btnContainer}</div>`;
            break;
        case 'checkbox':
            contentHTML += '<div class="checkbox-group">';
            question.options.forEach(opt => {
                contentHTML += `
                    <label class="custom-checkbox">
                        <input type="checkbox" value="${opt}">
                        <span class="checkmark"></span> ${opt}
                    </label>`;
            });
            contentHTML += '</div>';
            contentHTML += `<div class="btn-container">
                             <button class="btn-secondary" data-action="back">Voltar</button>
                             <button class="btn-accent" data-action="next-checkbox" data-next="${question.next}">Próximo</button>
                           </div>`;
            break;
    }

    const step = document.createElement('div');
    step.className = 'step';
    step.id = `step-${stepId}`;
    step.innerHTML = contentHTML;

    // Adiciona botão de voltar se não for o primeiro passo
    if (history.length > 0 && question.type === 'text') {
        const nextButton = step.querySelector('.btn-primary');
        const buttonContainer = document.createElement('div');
        buttonContainer.className = 'btn-container';
        buttonContainer.innerHTML = `<button class="btn-secondary" data-action="back">Voltar</button>`;
        
        nextButton.parentNode.replaceChild(buttonContainer, nextButton);
        buttonContainer.appendChild(nextButton);
    }
    
    return step;
}

function showFinalScreen() {
    const finalQuestion = questions['FINAL']; // Pega os textos do questions.js
    const finalStep = document.createElement('div');
    finalStep.className = 'step';
    finalStep.id = 'step-final'; // Damos um ID para ser tratado como um passo
    finalStep.style.textAlign = 'center';
    finalStep.innerHTML = `
        <h2>${finalQuestion.title}</h2>
        <p class="subtitle">${finalQuestion.subtitle}</p>
        <p style="font-size: 3em;">🎉</p>
    `;
    return finalStep; // Retorna o elemento HTML do passo final
}

// --- Funções de Lógica e Navegação ---

function goToStep(stepId) {
    if (!stepId) return;

    const currentStepEl = document.getElementById(`step-${currentStepId}`);
    if (currentStepEl) {
        currentStepEl.classList.add('exiting');
    }

    // Decide se cria um passo de pergunta ou o passo final
    const isFinalStep = stepId === 'FINAL';
    const newStepEl = isFinalStep ? showFinalScreen() : createStepHTML(stepId, questions[stepId]);

    if (!newStepEl) {
        console.error(`Passo "${stepId}" não encontrado ou falhou ao criar!`);
        return;
    }

    formContent.appendChild(newStepEl);
    adjustHeight(newStepEl); // Passa o novo elemento para calcular a altura correta

    setTimeout(() => {
        if (currentStepEl) currentStepEl.remove();
        newStepEl.classList.add('active');
        const input = newStepEl.querySelector('input[type="text"]');
        if (input) input.focus();
    }, 50); // Delay para a animação de entrada

    history.push(currentStepId);
    currentStepId = stepId;

    if (isFinalStep) {
        progressFill.style.width = '100%';
        console.log("Dados Finais:", leadData);
        salvarNoSupabase(); // Chama a função para salvar os dados
    } else {
        updateProgress();
    }
}

function goBack() {
    const prevStepId = history.pop();
    if (prevStepId) {
        // Remove o passo atual sem animação de saída
        const currentStepEl = document.getElementById(`step-${currentStepId}`);
        if (currentStepEl) currentStepEl.remove();
        
        // Recria o passo anterior
        currentStepId = null; // Reseta para o goToStep funcionar corretamente
        goToStep(prevStepId);
        history.pop(); // Remove o passo duplicado que o goToStep adiciona
    }
}

function handleAction(e) {
    const target = e.target.closest('button');
    if (!target) return;

    const action = target.dataset.action;
    const currentQuestion = questions[currentStepId];

    if (action === 'back') {
        goBack();
        return;
    }

    let nextStepId = target.dataset.next;
    let value;

    if (action === 'next-text') {
        const input = document.getElementById(currentQuestion.key);
        if (input.value.trim() === '') {
            alert('Por favor, preencha o campo para continuar.');
            input.focus();
            return;
        }
        value = input.value.trim();
    } else if (action === 'choice') {
        value = target.dataset.value === 'true' ? true : target.dataset.value === 'false' ? false : target.dataset.value;
    } else if (action === 'next-checkbox') {
        const checked = formContent.querySelectorAll('input[type="checkbox"]:checked');
        value = Array.from(checked).map(cb => cb.value);
    }

    if (currentQuestion.key) {
        leadData[currentQuestion.key] = value;
    }

    goToStep(nextStepId);
}

// --- Funções Auxiliares ---

function adjustHeight(element) {
    const stepToMeasure = element || formContent.querySelector('.step.active');
    if (stepToMeasure) {
        formContainer.style.height = (stepToMeasure.offsetHeight + 80) + 'px'; // 80px para o padding
    }
}

function updateProgress() {
    const stepIndex = Object.keys(questions).indexOf(currentStepId.toString());
    const totalVisibleSteps = 7; // Ajuste conforme o número de passos no fluxo mais longo
    const progress = (stepIndex / totalVisibleSteps) * 100;
    progressFill.style.width = `${progress}%`;
}

// --- Inicialização ---

document.addEventListener('DOMContentLoaded', () => {
    goToStep(1);
    formContainer.addEventListener('click', handleAction);
    window.addEventListener('resize', adjustHeight);
});

// --- Função de Envio ao Supabase (Exemplo) ---
async function salvarNoSupabase() {
    // Suas credenciais Supabase
    const SUPABASE_URL = "https://quuhlrkvtbtojfhxdrfi.supabase.co";
    const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF1dWhscmt2dGJ0b2pmaHhkcmZpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ0MTY4MjcsImV4cCI6MjA5OTk5MjgyN30.ij2ECBRlGtxTcyZzv7TXfTqRnHf9OSjmqsdd3F31HoI";

    // Cria o cliente Supabase (a biblioteca foi adicionada no HTML)
    const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    // Mapeia todos os dados coletados para envio
    const { data, error } = await _supabase.from('leads_fibra').insert([leadData]);

    if (error) {
        console.error('Erro ao salvar:', error.message);
        alert('Houve um erro ao finalizar seu cadastro, mas seus dados foram logados no console.');
    } else {
        console.log('Salvo com sucesso no Supabase!');
    }
}