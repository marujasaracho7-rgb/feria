// 1. Banco de preguntas de Running (3 opciones, 1 correcta)
const quizData = [
    {
        question: "¿Cuál es la distancia exacta de una maratón oficial?",
        options: ["42.195 kilómetros", "21.097 kilómetros", "50.000 kilómetros"],
        correct: 0 // Posición 0: "42.195 kilómetros"
    },
    {
        question: "¿Quién ostenta el récords mundial oficial de los 100 metros lisos?",
        options: ["Eliud Kipchoge", "Usain Bolt", "Carl Lewis"],
        correct: 1 // Posición 1: "Usain Bolt"
    },
    {
        question: "¿Qué significa el término sueco 'Fartlek' en el running?",
        options: ["Carrera continua lenta", "Descanso activo", "Juego de velocidades"],
        correct: 2 // Posición 2: "Juego de velocidades"
    },
    {
        question: "Al cruzar la meta, ¿qué parte del cuerpo determina el tiempo oficial?",
        options: ["El torso (pecho)", "La cabeza", "Las manos"],
        correct: 0 // Posición 0: "El torso (pecho)"
    },
    {
        question: "¿Cuál es la superficie recomendada para reducir el impacto articular?",
        options: ["Asfalto", "Pista de tartán o tierra", "Cemento"],
        correct: 1 // Posición 1: "Pista de tartán o tierra"
    }
];

let currentQuestionIndex = 0;
let score = 0;

// Referencias a los elementos de la interfaz (HTML)
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionNumberElement = document.getElementById('question-number');
const questionTextElement = document.getElementById('question-text');
const optionsContainer = document.getElementById('options');
const scoreTextElement = document.getElementById('score-text');

// 2. Función para renderizar la pregunta actual
function loadQuestion() {
    const currentQuiz = quizData[currentQuestionIndex];
    
    // Cambiar textos de la pregunta
    questionNumberElement.innerText = `Pregunta ${currentQuestionIndex + 1} de ${quizData.length}`;
    questionTextElement.innerText = currentQuiz.question;
    
    // Limpiar los botones anteriores
    optionsContainer.innerHTML = '';
    
    // Generar los botones para las 3 opciones actuales
    currentQuiz.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('btn-option');
        button.onclick = () => checkAnswer(index);
        optionsContainer.appendChild(button);
    });
}

// 3. Función para evaluar la respuesta seleccionada
function checkAnswer(selectedIndex) {
    // Si coincide con el índice correcto de la base de datos, suma un punto
    if (selectedIndex === quizData[currentQuestionIndex].correct) {
        score++;
    }
    
    // Avanzar a la siguiente pregunta
    currentQuestionIndex++;
    
    // Si quedan preguntas, carga la siguiente; si no, va a los resultados
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// 4. Función para mostrar la pantalla final
function showResults() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    scoreTextElement.innerText = `Completaste la carrera. ¡Acertaste ${score} de ${quizData.length} respuestas!`;
}

// 5. Función para reiniciar la trivia
function restartQuiz() {
    score = 0;
    currentQuestionIndex = 0;
    resultScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    loadQuestion();
}

// Arranca la aplicación por primera vez
loadQuestion();