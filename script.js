const questions = [
    {
        question: "Какой язык используется для веб-разметки?",
        options: ["HTML", "Python", "C++", "Java"],
        answer: "HTML"
    },
    {
        question: "Сколько секунд в минуте?",
        options: ["60", "100", "50", "30"],
        answer: "60"
    },
    {
        question: "Какой символ используется для комментариев в JavaScript?",
        options: ["//", "/* */", "#", "<!-- -->"],
        answer: "//"
    },
    {
        question: "Что такое CSS?",
        options: ["Каскадные таблицы стилей", "Язык программирования", "База данных", "Сервер"],
        answer: "Каскадные таблицы стилей"
    },
    {
        question: "Что делает функция alert() в JavaScript?",
        options: ["Показывает сообщение", "Создает переменную", "Запускает цикл", "Добавляет элемент в массив"],
        answer: "Показывает сообщение"
    }
];

// Перемешивание вопросов
let shuffledQuestions = questions.sort(() => Math.random() - 0.5);
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timePerQuestion = 15;
let remainingTime = timePerQuestion;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const timerEl = document.getElementById("time");
const resultEl = document.getElementById("result");

function startTimer() {
    remainingTime = timePerQuestion;
    timerEl.textContent = remainingTime;
    clearInterval(timer);
    timer = setInterval(() => {
        remainingTime--;
        timerEl.textContent = remainingTime;
        if (remainingTime <= 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

function showQuestion() {
    clearInterval(timer);
    startTimer();
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    questionEl.textContent = currentQuestion.question;
    answersEl.innerHTML = "";
    currentQuestion.options.sort(() => Math.random() - 0.5); // перемешивание вариантов
    currentQuestion.options.forEach(option => {
        const btn = document.createElement("button");
        btn.textContent = option;
        btn.addEventListener("click", () => selectAnswer(option));
        answersEl.appendChild(btn);
    });
}

function selectAnswer(selected) {
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    if (selected === currentQuestion.answer) {
        score++;
    }
    nextQuestion();
}

function nextQuestion() {
    clearInterval(timer);
    currentQuestionIndex++;
    if (currentQuestionIndex < shuffledQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    questionEl.style.display = "none";
    answersEl.style.display = "none";
    nextBtn.style.display = "none";
    restartBtn.style.display = "inline-block";
    timerEl.parentElement.style.display = "none";

    resultEl.style.display = "block";
    let grade = "";
    if (score <= 2) grade = "Плохо";
    else if (score <= 4) grade = "Хорошо";
    else grade = "Отлично";

    resultEl.innerHTML = `Вы набрали ${score} из ${shuffledQuestions.length} баллов.<br>Оценка: ${grade}`;
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    shuffledQuestions = questions.sort(() => Math.random() - 0.5);
    questionEl.style.display = "block";
    answersEl.style.display = "flex";
    nextBtn.style.display = "inline-block";
    restartBtn.style.display = "none";
    timerEl.parentElement.style.display = "block";
    resultEl.style.display = "none";
    showQuestion();
}

nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

// Старт викторины при загрузке
showQuestion();