/* ==========================================
   ELEMENTS
========================================== */

const loadingScreen = document.getElementById("loadingScreen");
const cakeScene = document.getElementById("cakeScene");
const nightScene = document.getElementById("nightScene");
const finalScene = document.getElementById("finalScene");

const progressBar = document.getElementById("progressBar");
const percentage = document.getElementById("percentage");

const startBtn = document.getElementById("startBtn");

const birthdayMusic = document.getElementById("birthdayMusic");

const stars = document.getElementById("stars");

const balloonContainer = document.getElementById("balloonContainer");

const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");

/* ==========================================
   LOADING SCREEN
========================================== */

let progress = 0;

const loader = setInterval(() => {

    progress++;

    progressBar.style.width = progress + "%";
    percentage.textContent = progress + "%";

    if (progress >= 100) {

        clearInterval(loader);

        setTimeout(() => {

            loadingScreen.classList.add("hidden");

            cakeScene.classList.remove("hidden");
            cakeScene.classList.add("fadeIn");

        }, 500);

    }

}, 30);

/* ==========================================
   START SURPRISE
========================================== */

startBtn.addEventListener("click", async () => {

    try {

        birthdayMusic.volume = 1;
        birthdayMusic.currentTime = 0;

        await birthdayMusic.play();

        console.log("Music Started");

    } catch (err) {

        console.error("Music Error:", err);

    }

    cakeScene.classList.add("hidden");

    nightScene.classList.remove("hidden");
    nightScene.classList.add("fadeIn");

    createStars();

    createBalloons();

});

/* ==========================================
   STARS
========================================== */

function createStars() {

    stars.innerHTML = "";

    for (let i = 0; i < 150; i++) {

        const star = document.createElement("div");

        star.className = "star";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.animationDelay = (Math.random() * 2) + "s";

        stars.appendChild(star);

    }

}

/* ==========================================
   BALLOONS
========================================== */

let popped = 0;

const totalBalloons = 15;

function createBalloons() {

    balloonContainer.innerHTML = "";

    popped = 0;

    const colors = [
        "#ff4d6d",
        "#4dabf7",
        "#ffd43b",
        "#69db7c",
        "#b197fc",
        "#ff922b",
        "#20c997",
        "#ff6b6b"
    ];

    for (let i = 0; i < totalBalloons; i++) {

        const balloon = document.createElement("div");

        balloon.className = "balloon";

        balloon.style.left = (Math.random() * 90) + "%";

        balloon.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        balloon.style.animationDuration =
            (8 + Math.random() * 5) + "s";

        balloon.addEventListener("click", () => {

            balloon.style.transition = "0.2s";

            balloon.style.transform = "scale(1.5)";

            balloon.style.opacity = "0";

            setTimeout(() => {

                balloon.remove();

            }, 200);

            popped++;

            if (popped >= totalBalloons) {

                showFinalScene();

            }

        });

        balloonContainer.appendChild(balloon);

    }

}

/* ==========================================
   FINAL SCENE
========================================== */

function showFinalScene() {

    nightScene.classList.add("hidden");

    finalScene.classList.remove("hidden");

    finalScene.classList.add("fadeIn");

    resizeCanvas();

    startFireworks();

}

/* ==========================================
   FIREWORKS
========================================== */

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

window.addEventListener("resize", resizeCanvas);

function drawFirework() {

    const x = Math.random() * canvas.width;
    const y = Math.random() * (canvas.height / 2);

    for (let i = 0; i < 100; i++) {

        const angle = Math.random() * Math.PI * 2;
        const length = Math.random() * 120;

        ctx.beginPath();

        ctx.moveTo(x, y);

        ctx.lineTo(
            x + Math.cos(angle) * length,
            y + Math.sin(angle) * length
        );

        ctx.strokeStyle =
            `hsl(${Math.random() * 360},100%,60%)`;

        ctx.lineWidth = 2;

        ctx.stroke();

    }

}

function startFireworks() {

    resizeCanvas();

    let count = 0;

    const timer = setInterval(() => {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        drawFirework();

        count++;

        if (count >= 20) {

            clearInterval(timer);

        }

    }, 300);

}