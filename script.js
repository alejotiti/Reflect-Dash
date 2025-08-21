const startGameButton = document.querySelector(".start-btn");
const retryGameButton = document.querySelector(".retry-btn");
const target = document.querySelector(".target");
const gameArea = document.querySelector(".game-area");
const lives = document.querySelector(".lives");
const points = document.querySelector(".points");
const retryGameMenu = document.querySelector(".retry-game-menu");
const highScore = document.querySelector(".high-score");

const TARGET_WIDTH = 40, TARGET_HEIGHT = 40;
let shrinkId = null;

function targetRandomPosition() {
    const maxX = gameArea.clientWidth - TARGET_WIDTH;
    const maxY = gameArea.clientHeight - TARGET_HEIGHT;

    const x = Math.floor(Math.random() * (maxX + 1));
    const y = Math.floor(Math.random() * (maxY + 1));

    target.style.width = TARGET_WIDTH + "px";
    target.style.height = TARGET_HEIGHT + "px";
    target.style.left = x + "px";
    target.style.top = y + "px";
    target.style.display = "block";
}

function getLives() {
    return parseInt(lives.textContent.replace(/\D/g, ""), 10) || 0;
}

function setLives(n) {
    lives.textContent = `Extra Lives: ${n}`;
}

function getPoints() {
    return parseInt(points.textContent.replace(/\D/g, ""), 10) || 0;
}

function setPoints(n) {
    points.textContent = `Points: ${n}`;
}

function getHighScore() {
    return parseInt(highScore.textContent.replace(/\D/g, ""), 10) || 0;
}

function setHighScore(n) {
    highScore.textContent = `High score: ${n}`;
    localStorage.setItem("highScore", n);
}

function showRetryMenu() {
    target.style.display = "none";

    retryGameMenu.style.display = "flex";
}

function startShrinking() {
    if (shrinkId) clearInterval(shrinkId);
    let intervalTime = 80;

    if (getPoints() >= 10) {
        intervalTime = 50;
    }

    shrinkId = setInterval(() => {
        const w = target.offsetWidth;
        const h = target.offsetHeight;

        if (w <= 8 || h <= 8) {
            clearInterval(shrinkId);

            const current = getLives();
            if (current > 0) {
                setLives(current - 1);
                targetRandomPosition();
                startShrinking();
            } else {
                showRetryMenu();
            }

            return;
        }

        target.style.width = (w - 1) + "px";
        target.style.height = (h - 1) + "px";
    }, intervalTime);
}

function gameWorking() {
    startGameButton.style.display = "none";
    retryGameMenu.style.display = "none";
    setLives(3);
    setPoints(0);
    targetRandomPosition();
    startShrinking();
}

startGameButton.addEventListener("click", gameWorking);

retryGameButton.addEventListener("click", gameWorking);

document.addEventListener("DOMContentLoaded", () => {
    const saved = Number(localStorage.getItem("highScore")) || 0;
    setHighScore(saved);
});

target.addEventListener("click", () => {
    const newPoints = getPoints() + 1;
    setPoints(newPoints);

    if (newPoints > getHighScore()) {
        setHighScore(newPoints);
    }

    targetRandomPosition();
    startShrinking();
});