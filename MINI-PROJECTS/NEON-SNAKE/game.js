
// ==========================
// NEON SNAKE - GAME ENGINE
// STAGE 1: CANVAS SETUP
// ==========================

// Get the canvas element
const canvas = document.getElementById("game-canvas");

// Get its drawing context
const ctx = canvas.getContext("2d");

// Game configuration
const GRID_SIZE = 20;
const TILE_COUNT = canvas.width / GRID_SIZE;

// Initial snake
let snake = [
    { x: 7, y: 15 },
    { x: 6, y: 15 },
    { x: 5, y: 15 },
    { x: 4, y: 15 }
];

// Initial food
let food = {
    x: 20,
    y: 15
};

// ==========================
// DRAW BACKGROUND GRID
// ==========================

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

// ==========================
// DRAW SNAKE
// ==========================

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

// ==========================
// DRAW FOOD
// ==========================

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

// ==========================
// RENDER EVERYTHING
// ==========================

function renderGame() {

    // Clear previous drawing
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawGrid();
    drawFood();
    drawSnake();
}

// Initial rendering
renderGame();

console.log("NEON SNAKE INITIALIZED");