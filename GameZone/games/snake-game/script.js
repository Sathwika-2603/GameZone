
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreElement = document.getElementById("score");
const message = document.getElementById("message");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const box = 20;
const total = canvas.width / box;

let snake;
let food;
let direction;
let nextDirection;
let score = 0;
let gameInterval = null;
let gameRunning = false;

// Reset game
function resetGame() {
    snake = [
        { x: 200, y: 200 },
        { x: 180, y: 200 },
        { x: 160, y: 200 }
    ];

    direction = "RIGHT";
    nextDirection = "RIGHT";
    score = 0;

    scoreElement.textContent = score;

    createFood();
    drawGame();
}

// Create food
function createFood() {
    do {
        food = {
            x: Math.floor(Math.random() * total) * box,
            y: Math.floor(Math.random() * total) * box
        };
    } while (
        snake.some(part => part.x === food.x && part.y === food.y)
    );
}

// Draw game
function drawGame() {
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ef4444";
    ctx.fillRect(food.x, food.y, box, box);

    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? "#86efac" : "#22c55e";
        ctx.fillRect(part.x, part.y, box - 2, box - 2);
    });
}

// Change direction (PC and mobile)
function changeDirection(newDirection) {
    if (newDirection === "UP" && direction !== "DOWN") {
        nextDirection = "UP";
    }
    else if (newDirection === "DOWN" && direction !== "UP") {
        nextDirection = "DOWN";
    }
    else if (newDirection === "LEFT" && direction !== "RIGHT") {
        nextDirection = "LEFT";
    }
    else if (newDirection === "RIGHT" && direction !== "LEFT") {
        nextDirection = "RIGHT";
    }
}

// Move snake
function moveSnake() {
    direction = nextDirection;

    const head = { ...snake[0] };

    if (direction === "UP") head.y -= box;
    if (direction === "DOWN") head.y += box;
    if (direction === "LEFT") head.x -= box;
    if (direction === "RIGHT") head.x += box;

    const eatingFood = head.x === food.x && head.y === food.y;

    // Wall collision
    if (
        head.x < 0 ||
        head.y < 0 ||
        head.x >= canvas.width ||
        head.y >= canvas.height
    ) {
        endGame();
        return;
    }

    // Self collision
    const bodyToCheck = eatingFood ? snake : snake.slice(0, -1);

    if (bodyToCheck.some(part => part.x === head.x && part.y === head.y)) {
        endGame();
        return;
    }

    snake.unshift(head);

    if (eatingFood) {
        score += 10;
        scoreElement.textContent = score;
        createFood();
    } else {
        snake.pop();
    }

    drawGame();
}

// Start game
function startGame() {
    if (gameRunning) return;

    resetGame();

    gameRunning = true;
    message.textContent = "Game started! Good luck!";

    gameInterval = setInterval(moveSnake, 130);
}

// End game
function endGame() {
    clearInterval(gameInterval);
    gameInterval = null;
    gameRunning = false;

    message.textContent = "Game Over! Final Score: " + score;
}

// Restart game
function restartGame() {
    clearInterval(gameInterval);
    gameInterval = null;
    gameRunning = false;

    resetGame();

    message.textContent = "Press Start Game to play!";
}

// PC keyboard controls
document.addEventListener("keydown", function(event) {
    const keys = [
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight"
    ];

    if (keys.includes(event.key)) {
        event.preventDefault();
    }

    if (!gameRunning) return;

    if (event.key === "ArrowUp") changeDirection("UP");
    if (event.key === "ArrowDown") changeDirection("DOWN");
    if (event.key === "ArrowLeft") changeDirection("LEFT");
    if (event.key === "ArrowRight") changeDirection("RIGHT");
});

// Mobile swipe controls
let touchStartX = 0;
let touchStartY = 0;

canvas.addEventListener("touchstart", function(event) {
    event.preventDefault();

    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;

}, { passive: false });

canvas.addEventListener("touchend", function(event) {
    event.preventDefault();

    if (!gameRunning) return;

    const touchEndX = event.changedTouches[0].clientX;
    const touchEndY = event.changedTouches[0].clientY;

    const differenceX = touchEndX - touchStartX;
    const differenceY = touchEndY - touchStartY;

    if (Math.max(Math.abs(differenceX), Math.abs(differenceY)) < 20) {
        return;
    }

    if (Math.abs(differenceX) > Math.abs(differenceY)) {
        changeDirection(differenceX > 0 ? "RIGHT" : "LEFT");
    } else {
        changeDirection(differenceY > 0 ? "DOWN" : "UP");
    }

}, { passive: false });

// Mobile directional buttons
document.querySelectorAll(".mobile-controls button").forEach(button => {
    button.addEventListener("click", function() {
        if (!gameRunning) return;

        const directionName = this.textContent.trim();

        if (directionName.includes("⬆")) changeDirection("UP");
        if (directionName.includes("⬇")) changeDirection("DOWN");
        if (directionName.includes("⬅")) changeDirection("LEFT");
        if (directionName.includes("➡")) changeDirection("RIGHT");
    });
});

// Game buttons
startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", restartGame);

// Show initial game board
resetGame();
