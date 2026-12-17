
// Բացվող մենյու
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
    });
});

// Վերև վերադառնալու կոճակ
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Հարցաշար
const questions = [
    {
        question: "Ո՞րն է Հայաստանի մայրաքաղաքը։",
        answers: ["Գյումրի", "Երևան", "Վանաձոր", "Կապան"],
        correct: 1
    },
    {
        question: "Ո՞ր թվականին Հայաստանը ընդունեց քրիստոնեությունը որպես պետական կրոն։",
        answers: ["301 թ.", "405 թ.", "451 թ.", "885 թ."],
        correct: 0
    },
    {
        question: "Ո՞վ է ստեղծել հայոց այբուբենը։",
        answers: ["Մովսես Խորենացի", "Գրիգոր Լուսավորիչ", "Մեսրոպ Մաշտոց", "Կոմիտաս"],
        correct: 2
    },
    {
        question: "Ո՞րն է Հայաստանի ամենամեծ լիճը։",
        answers: ["Արփի", "Սևան", "Պարզ", "Քարի"],
        correct: 1
    },
    {
        question: "Ո՞ր լեռն է Հայաստանի ազգային խորհրդանիշներից մեկը։",
        answers: ["Արագած", "Արարատ", "Աժդահակ", "Խուստուփ"],
        correct: 1
    },
    {
        question: "Ո՞ր քաղաքն է հայտնի որպես Հայաստանի երկրորդ քաղաք։",
        answers: ["Աբովյան", "Հրազդան", "Գյումրի", "Արմավիր"],
        correct: 2
    },
    {
        question: "Ինչպե՞ս է կոչվում հայկական ավանդական բարակ հացը։",
        answers: ["Բագետ", "Լավաշ", "Պիտա", "Նան"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const resultElement = document.getElementById("result");
const nextBtn = document.getElementById("nextBtn");
const progressElement = document.getElementById("progress");

function showQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;
    answersElement.innerHTML = "";
    resultElement.textContent = "";

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer";

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        answersElement.appendChild(button);
    });

    progressElement.textContent =
        `Հարց ${currentQuestion + 1} / ${questions.length}`;

    nextBtn.textContent =
        currentQuestion === questions.length - 1
        ? "Ավարտել թեստը"
        : "Հաջորդ հարցը";
}

function checkAnswer(index, selectedButton) {
    if (answered) return;

    answered = true;

    const correct = questions[currentQuestion].correct;
    const buttons = answersElement.querySelectorAll("button");

    buttons.forEach((button, i) => {
        button.disabled = true;

        if (i === correct) {
            button.classList.add("correct");
        }
    });

    if (index === correct) {
        score++;
        resultElement.textContent = "✓ Ճիշտ պատասխան է։ Ապրե՛ս։";
        resultElement.style.color = "green";
    } else {
        selectedButton.classList.add("wrong");
        resultElement.textContent = "✗ Սխալ պատասխան։ Փորձիր հաջորդ հարցը։";
        resultElement.style.color = "red";
    }
}

nextBtn.addEventListener("click", () => {
    if (!answered) {
        resultElement.textContent = "Նախ ընտրիր պատասխանը։";
        resultElement.style.color = "#a82626";
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showFinalResult();
    }
});

function showFinalResult() {
    questionElement.textContent = "Թեստն ավարտվեց 🇦🇲";
    answersElement.innerHTML = "";

    resultElement.textContent =
        `Դու հավաքեցիր ${score} միավոր՝ ${questions.length}-ից։`;

    resultElement.style.color = "#a82626";

    progressElement.textContent =
        score >= 5 ? "Ապրե՛ս, դու լավ գիտես Հայաստանը։" :
        "Շարունակիր ուսումնասիրել մեր հայրենիքը։";

    nextBtn.textContent = "Կրկին անցնել";

    nextBtn.onclick = () => {
        currentQuestion = 0;
        score = 0;
        nextBtn.onclick = null;
        showQuestion();
    };
}

showQuestion();
