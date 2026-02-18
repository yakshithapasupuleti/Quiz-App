const questions = [
{
    question: "What is the capital of India?",
    answers: [
        { text: "Mumbai", correct: false },
        { text: "New Delhi", correct: true },
        { text: "Chennai", correct: false },
        { text: "Kolkata", correct: false }
    ]
},
{
    question: "Which planet is called Red Planet?",
    answers: [
        { text: "Mars", correct: true },
        { text: "Earth", correct: false },
        { text: "Venus", correct: false },
        { text: "Jupiter", correct: false }
    ]
},
{
    question: "Who is Father of Indian Constitution?",
    answers: [
        { text: "B. R. Ambedkar", correct: true },
        { text: "Gandhi", correct: false },
        { text: "Nehru", correct: false },
        { text: "Patel", correct: false }
    ]
},
{
    question: "Largest ocean in the world?",
    answers: [
        { text: "Pacific Ocean", correct: true },
        { text: "Indian Ocean", correct: false },
        { text: "Atlantic Ocean", correct: false },
        { text: "Arctic Ocean", correct: false }
    ]
},
{
    question: "How many continents are there?",
    answers: [
        { text: "7", correct: true },
        { text: "6", correct: false },
        { text: "5", correct: false },
        { text: "8", correct: false }
    ]
},
{
    question: "Which country launched Chandrayaan-3?",
    answers: [
        { text: "India", correct: true },
        { text: "USA", correct: false },
        { text: "China", correct: false },
        { text: "Russia", correct: false }
    ]
}
];

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 30;
let timer;

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const scoreElement = document.getElementById("score");
const timerElement = document.getElementById("timer");

const startScreen = document.getElementById("start-screen");
const quizContainer = document.getElementById("quiz");
const startBtn = document.getElementById("start-btn");

startBtn.addEventListener("click", () => {

    const name = document.getElementById("name").value.trim();
    const roll = document.getElementById("roll").value.trim();

    if (name === "" || roll === "") {
        alert("Enter Name and Roll Number");
        return;
    }

    startScreen.style.display = "none";
    quizContainer.style.display = "block";

    startQuiz();
});

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    startTimer();
    showQuestion();
}

function startTimer() {
    timeLeft = 40;
    timerElement.innerText = "Time Left: " + timeLeft + "s";

    timer = setInterval(() => {
        timeLeft--;
        timerElement.innerText = "Time Left: " + timeLeft + "s";

        if (timeLeft <= 0) {
            clearInterval(timer);
            showResult();
        }
    }, 1000);
}

function showQuestion() {

    answerButtons.innerHTML = "";
    nextButton.style.display = "none";

    let current = questions[currentQuestionIndex];
    questionElement.innerText = current.question;

    current.answers.forEach(answer => {

        const btn = document.createElement("button");
        btn.innerText = answer.text;

        btn.addEventListener("click", () => {

            if (answer.correct) {
                btn.style.background = "green";
                score++;
            } else {
                btn.style.background = "red";
            }

            Array.from(answerButtons.children)
                .forEach(b => b.disabled = true);

            nextButton.style.display = "block";
        });

        answerButtons.appendChild(btn);
    });
}

nextButton.addEventListener("click", () => {

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {

    clearInterval(timer);

    questionElement.innerText = "Quiz Finished 🎉";
    answerButtons.innerHTML = "";
    nextButton.style.display = "none";

    scoreElement.innerText =
        "Your Score: " + score + " / " + questions.length;
}
	