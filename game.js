
let questions = [
    {
        question: "What makes my day better? ❤️",
        answers: [
            "Your smile",
            "Pizza",
            "Sleeping",
            "Playing games"
        ],
        correct: 0
    },
    {
        question: "What's my favourite thing about you? 💗",
        answers: [
            "Your smile",
            "Your laugh",
            "Your personality",
            "Everything!"
        ],
        correct: 3
    },
    {
        question: "What would I choose? 💕",
        answers: [
            "A day with you",
            "A shopping trip",
            "A gaming session",
            "A long nap"
        ],
        correct: 0
    },
    {
        question: "What do you deserve? 🎀",
        answers: [
            "One flower",
            "A little gift",
            "All the happiness in the world",
            "A chocolate"
        ],
        correct: 2
    },
    {
        question: "How special are you to me? 💖",
        answers: [
            "A little",
            "Very special",
            "More than words can explain",
            "Not sure"
        ],
        correct: 2
    }
];

let current = 0;
let score = 0;
let answered = false;

function loadQuestion() {

    answered = false;

    document.getElementById("feedback").innerText = "";
    document.getElementById("next").style.display = "none";

    let q = questions[current];

    document.getElementById("question").innerText =
        q.question;

    let answerBox = document.getElementById("answers");

    answerBox.innerHTML = "";

    q.answers.forEach(function(answer, index) {

        let btn = document.createElement("button");

        btn.innerText = answer;
        btn.className = "answer";

        btn.onclick = function() {
            checkAnswer(index, btn);
        };

        answerBox.appendChild(btn);
    });
}

function checkAnswer(index, selected) {

    if (answered) return;

    answered = true;

    let correct = questions[current].correct;

    if (index === correct) {
        score++;
        selected.classList.add("correct");

        document.getElementById("feedback").innerText =
            "Yayyy! You got it right! 💗";
    } else {
        selected.classList.add("wrong");

        document.getElementById("feedback").innerText =
            "Awww! Nice try! ❤️";
    }

    document.getElementById("next").style.display =
        "inline-block";
}

function nextQuestion() {

    current++;

    if (current < questions.length) {
        loadQuestion();
    } else {

        document.querySelector(".quiz-box").style.display =
            "none";

        document.getElementById("result").innerText =
            "You completed the quiz! 💕 " +
            score + "/" + questions.length +
            " correct! But you get 100/100 for being YOU! ❤️";

        document.getElementById("finalBtn").style.display =
            "inline-block";
    }
}

loadQuestion();
