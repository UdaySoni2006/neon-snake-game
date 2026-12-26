
/* =====================================
   NEON SNAKE
   STAGE 2: COMPLETE GAME ENGINE
   ===================================== */

// 1. GET HTML ELEMENTS

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const scoreDisplay = document.getElementById("score");
const highScoreDisplay = document.getElementById("high-score");

const overlay = document.getElementById("game-overlay");
const startBtn = document.getElementById("start-btn");

const gameStatus = document.getElementById("game-status");


// 2. GAME CONFIGURATION

const GRID_SIZE = 20;
const TILE_COUNT = canvas.width / GRID_SIZE;

const GAME_SPEED = 120;

let gameLoop = null;
let score = 0;

let highScore = Number(localStorage.getItem("neonSnakeHighScore")) || 0;

highScoreDisplay.textContent = String(highScore).padStart(3, "0");


// 3. GAME VARIABLES

let snake;
let food;

let direction;
let nextDirection;

let isRunning = false;


// 4. RESET GAME

function resetGame() {

    snake = [
        { x: 7, y: 15 },
        { x: 6, y: 15 },
        { x: 5, y: 15 },
        { x: 4, y: 15 }
    ];

    direction = { x: 1, y: 0 };
    nextDirection = { x: 1, y: 0 };

    score = 0;

    scoreDisplay.textContent = "000";

    spawnFood();

    renderGame();
}


// 5. GENERATE FOOD

function spawnFood() {

    let validPosition = false;

    while (!validPosition) {

        food = {
            x: Math.floor(Math.random() * TILE_COUNT),
            y: Math.floor(Math.random() * TILE_COUNT)
        };

        validPosition = !snake.some(segment =>
            segment.x === food.x &&
            segment.y === food.y
        );
    }
}


// 6. DRAW BACKGROUND GRID

function drawGrid() {

    ctx.strokeStyle = "#142923";
    ctx.lineWidth = 0.5;

    for (let i = 0; i <= TILE_COUNT; i++) {

        ctx.beginPath();
        ctx.moveTo(i * GRID_SIZE, 0);
        ctx.lineTo(i * GRID_SIZE, canvas.height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i * GRID_SIZE);
        ctx.lineTo(canvas.width, i * GRID_SIZE);
        ctx.stroke();
    }
}


// 7. DRAW SNAKE

function drawSnake() {

    snake.forEach((segment, index) => {

        ctx.fillStyle = index === 0
            ? "#a3ffcc"
            : "#00ff9c";

        ctx.shadowColor = "#00ff9c";
        ctx.shadowBlur = index === 0 ? 18 : 10;

        ctx.fillRect(
            segment.x * GRID_SIZE + 2,
            segment.y * GRID_SIZE + 2,
            GRID_SIZE - 4,
            GRID_SIZE - 4
        );

    });

    ctx.shadowBlur = 0;
}


// 8. DRAW FOOD

function drawFood() {

    ctx.fillStyle = "#ff3864";

    ctx.shadowColor = "#ff3864";
    ctx.shadowBlur = 20;

    ctx.beginPath();

    ctx.arc(
        food.x * GRID_SIZE + GRID_SIZE / 2,
        food.y * GRID_SIZE + GRID_SIZE / 2,
        7,
        0,
        Math.PI * 2
    );

    ctx.fill();

    ctx.shadowBlur = 0;
}


// 9. RENDER GAME

function renderGame() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawGrid();
    drawFood();
    drawSnake();
}


// 10. KEYBOARD CONTROLS

document.addEventListener("keydown", function(event) {

    const key = event.key.toLowerCase();

    const controls = {

        arrowup:    { x: 0, y: -1 },
        w:          { x: 0, y: -1 },

        arrowdown:  { x: 0, y: 1 },
        s:          { x: 0, y: 1 },

        arrowleft:  { x: -1, y: 0 },
        a:          { x: -1, y: 0 },

        arrowright: { x: 1, y: 0 },
        d:          { x: 1, y: 0 }

    };

    const newDirection = controls[key];

    if (!newDirection || !isRunning) return;

    event.preventDefault();

    // Prevent reversing directly into ourselves

    if (
        newDirection.x === -direction.x &&
        newDirection.y === -direction.y
    ) {
        return;
    }

    // Also prevent conflicting rapid key presses

    if (
        newDirection.x === -nextDirection.x &&
        newDirection.y === -nextDirection.y
    ) {
        return;
    }

    nextDirection = newDirection;

});


// 11. MOVE SNAKE

function moveSnake() {

    direction = nextDirection;

    const head = {
        x: snake[0].x + direction.x,
        y: snake[0].y + direction.y
    };

    // Check wall collision

    if (
        head.x < 0 ||
        head.x >= TILE_COUNT ||
        head.y < 0 ||
        head.y >= TILE_COUNT
    ) {
        endGame();
        return;
    }

    // Check whether food is collected

    const ateFood =
        head.x === food.x &&
        head.y === food.y;

    // When not growing, the tail moves away.
    // Therefore, exclude the last segment from collision checking.

    const bodyToCheck = ateFood
        ? snake
        : snake.slice(0, -1);

    const hitSelf = bodyToCheck.some(segment =>
        segment.x === head.x &&
        segment.y === head.y
    );

    if (hitSelf) {
        endGame();
        return;
    }

    // Add new head

    snake.unshift(head);

    // Food collection

    if (ateFood) {

        score += 10;

        scoreDisplay.textContent =
            String(score).padStart(3, "0");

        if (score > highScore) {

            highScore = score;

            localStorage.setItem(
                "neonSnakeHighScore",
                highScore
            );

            highScoreDisplay.textContent =
                String(highScore).padStart(3, "0");
        }

        spawnFood();

    } else {

        // Remove tail if food wasn't eaten

        snake.pop();
    }

    renderGame();
}


// 12. GAME OVER

function endGame() {

    clearInterval(gameLoop);

    isRunning = false;

    gameStatus.textContent = "GAME OVER";

    overlay.style.display = "flex";

    document.querySelector(".overlay-label").textContent =
        "SYSTEM TERMINATED";

    document.querySelector(".overlay-content h1").innerHTML =
        'GAME<span> OVER</span>';

    document.querySelector(".overlay-description").textContent =
        `Final score: ${score}. Try again, runner.`;

    startBtn.textContent = "PLAY AGAIN";
}


// 13. START GAME

function startGame() {

    clearInterval(gameLoop);

    resetGame();

    isRunning = true;

    overlay.style.display = "none";

    gameStatus.textContent = "RUNNING";

    gameLoop = setInterval(moveSnake, GAME_SPEED);
}


// 14. START BUTTON

startBtn.addEventListener("click", startGame);


// 15. INITIALIZE GAME

resetGame();

console.log("NEON SNAKE ENGINE INITIALIZED");
