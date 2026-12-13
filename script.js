/* ==========================================
   CHRISTMAS WITH YOU
   A LITTLE CHRISTMAS LOVE STORY
========================================== */


/* ==========================================
   CONFIGURATION
========================================== */

// GANTI NAMA DI BAGIAN INI

const CONFIG = {
    yourName: "Your Favorite Person",
    partnerName: "My Love",

    letter: `Merry Christmas, my love. ❤️

I don't know how to describe how lucky I feel to have you in my life.

This year, I don't need a thousand presents or the biggest Christmas tree. Having you beside me is already more than enough.

Thank you for every smile, every little conversation, every laugh, and every beautiful moment we've shared.

I hope this Christmas brings you endless happiness, warm hugs, and everything your heart has been wishing for.

And if there's one thing I wish for, it's to spend many more Christmas seasons with you.

No matter how cold the winter gets, you will always be my warmest place.

I love you, always. ❤️`,

    finalMessage: `If I could make one wish this Christmas,
it would be to keep making beautiful
memories with you.

Thank you for being part of my world.

You are, and always will be,
my favorite Christmas gift. ❤️`
};


/* ==========================================
   ELEMENTS
========================================== */

const openBtn = document.getElementById("openBtn");
const opening = document.getElementById("opening");
const mainContent = document.getElementById("mainContent");

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

const typingText = document.getElementById("typingText");

let musicPlaying = false;


/* ==========================================
   CHRISTMAS SNOWFALL
========================================== */

const snowContainer = document.getElementById("snowContainer");

function createSnow() {

    const snow = document.createElement("span");

    snow.className = "snowflake";
    snow.innerHTML = Math.random() > 0.5 ? "❄" : "•";

    snow.style.left = Math.random() * 100 + "%";

    snow.style.fontSize =
        (Math.random() * 10 + 8) + "px";

    const duration = Math.random() * 5 + 5;

    snow.style.animationDuration = duration + "s";

    snow.style.opacity = Math.random() * 0.6 + 0.2;

    snowContainer.appendChild(snow);

    setTimeout(() => {
        snow.remove();
    }, duration * 1000);
}

setInterval(createSnow, 250);


/* ==========================================
   OPEN WEBSITE
========================================== */

openBtn.addEventListener("click", async () => {

    opening.style.transition = "opacity 1s ease";
    opening.style.opacity = "0";

    bgMusic.volume = 0.5;

    try {
        await bgMusic.play();
        musicPlaying = true;
        musicBtn.innerHTML = "♫";
    } catch (error) {
        musicPlaying = false;
        musicBtn.innerHTML = "♪";
    }

    setTimeout(() => {

        opening.classList.add("hidden");

        mainContent.classList.remove("hidden");

        window.scrollTo(0, 0);

        startTyping();

    }, 1000);

});


/* ==========================================
   MUSIC CONTROL
========================================== */

musicBtn.addEventListener("click", async () => {

    if (musicPlaying) {

        bgMusic.pause();

        musicPlaying = false;

        musicBtn.innerHTML = "♪";

    } else {

        try {

            await bgMusic.play();

            musicPlaying = true;

            musicBtn.innerHTML = "♫";

        } catch (error) {

            musicBtn.innerHTML = "♪";

        }

    }

});


/* ==========================================
   LOVE LETTER TYPING
========================================== */

let typingIndex = 0;
let typingStarted = false;

function startTyping() {

    if (typingStarted) return;

    typingStarted = true;

    const text = CONFIG.letter;

    function type() {

        if (typingIndex < text.length) {

            typingText.textContent += text.charAt(typingIndex);

            typingIndex++;

            let delay = text.charAt(typingIndex - 1) === "\n"
                ? 350
                : 35;

            setTimeout(type, delay);

        }

    }

    type();

}


/* ==========================================
   CATCH THE SNOWFLAKES GAME
========================================== */

const gameArea = document.getElementById("gameArea");
const gameStart = document.getElementById("gameStart");

const startGame = document.getElementById("startGame");

const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");

const gameMessage = document.getElementById("gameMessage");

let score = 0;
let gameTime = 30;

let gameRunning = false;

let gameInterval;
let snowInterval;


startGame.addEventListener("click", () => {

    if (gameRunning) return;

    score = 0;
    gameTime = 30;

    gameRunning = true;

    scoreDisplay.textContent = score;
    timerDisplay.textContent = gameTime;

    gameMessage.textContent = "";

    gameStart.classList.add("hidden");

    snowInterval = setInterval(spawnGameSnow, 750);

    gameInterval = setInterval(() => {

        gameTime--;

        timerDisplay.textContent = gameTime;

        if (gameTime <= 0) {

            endGame();

        }

    }, 1000);

});


function spawnGameSnow() {

    if (!gameRunning) return;

    const snow = document.createElement("button");

    snow.className = "falling-snow";

    snow.textContent = Math.random() > 0.5 ? "❄" : "✦";

    snow.style.left =
        Math.random() * (gameArea.clientWidth - 40) + "px";

    snow.style.top = "-35px";

    gameArea.appendChild(snow);

    snow.addEventListener("click", () => {

        if (!gameRunning) return;

        score++;

        scoreDisplay.textContent = score;

        snow.remove();

        if (score >= 10) {

            endGame(true);

        }

    });

    setTimeout(() => {

        snow.remove();

    }, 3000);

}


function endGame(won = false) {

    gameRunning = false;

    clearInterval(gameInterval);
    clearInterval(snowInterval);

    gameArea.querySelectorAll(".falling-snow").forEach(snow => {
        snow.remove();
    });

    if (won) {

        gameMessage.textContent =
            "You did it! You caught all my love! ❤️";

        confettiEffect();

    } else {

        gameMessage.textContent =
            "Time's up! But you still caught my heart. ❤️";

    }

    gameStart.classList.remove("hidden");

    gameStart.querySelector("p").textContent =
        won ? "You're my Christmas champion!" : "Wanna try again?";

    startGame.textContent = "PLAY AGAIN";

}


/* ==========================================
   CHRISTMAS LOVE QUIZ
========================================== */

const answerButtons = document.querySelectorAll(".answer-btn");

const quizResult = document.getElementById("quizResult");

const nextQuestion = document.getElementById("nextQuestion");

let quizAnswered = false;

answerButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (quizAnswered) return;

        quizAnswered = true;

        const answer = button.dataset.answer;

        if (answer === "2") {

            quizResult.textContent =
                "Correct! You're the best thing that ever happened to me. ❤️";

            button.style.background = "#dcebdc";

            confettiEffect();

        } else {

            quizResult.textContent =
                "Aww, close! But the real answer is YOU. ❤️";

            button.style.background = "#f1dfd8";

        }

        answerButtons.forEach(btn => {
            btn.disabled = true;
        });

        nextQuestion.classList.remove("hidden");

    });

});


nextQuestion.addEventListener("click", () => {

    document.getElementById("question").textContent =
        "What's my biggest Christmas wish?";

    const newAnswers = [
        "A mountain of presents 🎁",
        "A perfect snowy day ❄",
        "More beautiful moments with you ❤️"
    ];

    const answerContainer = document.getElementById("answers");

    answerContainer.innerHTML = "";

    newAnswers.forEach((answer, index) => {

        const btn = document.createElement("button");

        btn.className = "answer-btn";

        btn.textContent = answer;

        btn.addEventListener("click", () => {

            if (quizAnswered) return;

            quizAnswered = true;

            quizResult.textContent =
                index === 2
                ? "Exactly! I just want more time with you. ❤️"
                : "Nice try! My biggest wish is more time with you. ❤️";

            btn.style.background = "#dcebdc";

            answerContainer.querySelectorAll("button").forEach(b => {
                b.disabled = true;
            });

            confettiEffect();

            nextQuestion.classList.add("hidden");

        });

        answerContainer.appendChild(btn);

    });

    quizResult.textContent = "";

    nextQuestion.classList.add("hidden");

    quizAnswered = false;

});


/* ==========================================
   FINAL GIFT
========================================== */

const finalGiftBtn = document.getElementById("finalGiftBtn");

const finalGift = document.getElementById("finalGift");

const finalMessage = document.getElementById("finalMessage");

finalGiftBtn.addEventListener("click", () => {

    finalGift.classList.add("hidden");

    finalMessage.classList.remove("hidden");

    confettiEffect();

});


/* ==========================================
   CONFETTI EFFECT
========================================== */

function confettiEffect() {

    const symbols = ["❤️", "✨", "❄", "🎄", "💛"];

    for (let i = 0; i < 35; i++) {

        const confetti = document.createElement("span");

        confetti.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        confetti.style.position = "fixed";

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.top = "-30px";

        confetti.style.fontSize =
            (Math.random() * 15 + 15) + "px";

        confetti.style.zIndex = "999";

        confetti.style.pointerEvents = "none";

        confetti.style.transition =
            "transform 3s linear, opacity 3s linear";

        document.body.appendChild(confetti);

        const x = (Math.random() - 0.5) * 250;

        const y = window.innerHeight + 100;

        requestAnimationFrame(() => {

            confetti.style.transform =
                `translate(${x}px, ${y}px) rotate(720deg)`;

            confetti.style.opacity = "0";

        });

        setTimeout(() => {

            confetti.remove();

        }, 3100);

    }

}


/* ==========================================
   PERSONALIZATION
========================================== */

console.log("Merry Christmas! Made with love ❤️");
console.log("To: " + CONFIG.partnerName);
console.log("From: " + CONFIG.yourName);
