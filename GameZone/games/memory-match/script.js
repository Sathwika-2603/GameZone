
const gameBoard = document.getElementById("gameBoard");

const movesElement = document.getElementById("moves");
const timerElement = document.getElementById("timer");
const pairsElement = document.getElementById("pairs");

const message = document.getElementById("message");
const winMessage = document.getElementById("winMessage");
const finalResult = document.getElementById("finalResult");

const restartBtn = document.getElementById("restartBtn");
const playAgainBtn = document.getElementById("playAgainBtn");

const levelButtons = document.querySelectorAll(".level-btn");

const symbols = [
    "🍎", "🍌", "🍇", "🍓",
    "🍉", "🍒", "🥝", "🍍"
];

const levels = {
    easy: 4,
    medium: 6,
    hard: 8
};

let currentLevel = "easy";
let totalPairs = 4;

let firstCard = null;
let secondCard = null;

let lockBoard = false;
let moves = 0;
let matchedPairs = 0;

let seconds = 0;
let timerInterval = null;
let timerStarted = false;


// Shuffle the cards
function shuffleCards(array) {

    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
        [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


// Start a new game
function startGame(level = currentLevel) {

    currentLevel = level;
    totalPairs = levels[level];

    clearInterval(timerInterval);
    timerInterval = null;

    firstCard = null;
    secondCard = null;

    lockBoard = false;
    moves = 0;
    matchedPairs = 0;

    seconds = 0;
    timerStarted = false;

    movesElement.textContent = "0";
    timerElement.textContent = "00:00";

    pairsElement.textContent = `0 / ${totalPairs}`;

    winMessage.classList.add("hidden");

    message.textContent = "Find the matching pairs!";

    levelButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.level === level
        );
    });

    // Select symbols for the chosen difficulty
    const selectedSymbols = symbols.slice(0, totalPairs);

    // Create pairs and shuffle them
    const cardSymbols = shuffleCards([
        ...selectedSymbols,
        ...selectedSymbols
    ]);

    gameBoard.innerHTML = "";

    gameBoard.style.gridTemplateColumns =
        `repeat(4, minmax(0, 1fr))`;

    // Create the cards
    cardSymbols.forEach((symbol, index) => {

        const card = document.createElement("button");

        card.className = "card";
        card.textContent = "❓";
        card.dataset.symbol = symbol;
        card.setAttribute("aria-label", `Hidden card ${index + 1}`);

        card.addEventListener("click", () => {
            flipCard(card);
        });

        gameBoard.appendChild(card);
    });
}


// Start timer on first card flip
function startTimer() {

    if (timerStarted) return;

    timerStarted = true;

    timerInterval = setInterval(() => {

        seconds++;

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        timerElement.textContent =
            String(minutes).padStart(2, "0") +
            ":" +
            String(remainingSeconds).padStart(2, "0");

    }, 1000);
}


// Flip a card
function flipCard(card) {

    if (
        lockBoard ||
        card.classList.contains("flipped") ||
        card.classList.contains("matched")
    ) {
        return;
    }

    startTimer();

    card.textContent = card.dataset.symbol;
    card.classList.add("flipped");
    card.setAttribute("aria-label", card.dataset.symbol);

    if (!firstCard) {

        firstCard = card;
        return;
    }

    secondCard = card;

    moves++;
    movesElement.textContent = moves;

    checkMatch();
}


// Check whether two cards match
function checkMatch() {

    const isMatch =
        firstCard.dataset.symbol === secondCard.dataset.symbol;

    if (isMatch) {

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        firstCard.disabled = true;
        secondCard.disabled = true;

        matchedPairs++;

        pairsElement.textContent =
            `${matchedPairs} / ${totalPairs}`;

        resetTurn();

        if (matchedPairs === totalPairs) {
            endGame();
        }

    } else {

        lockBoard = true;

        message.textContent = "Not a match! Try again.";

        setTimeout(() => {

            firstCard.textContent = "❓";
            secondCard.textContent = "❓";

            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            firstCard.setAttribute("aria-label", "Hidden card");
            secondCard.setAttribute("aria-label", "Hidden card");

            resetTurn();

            message.textContent = "Keep searching for pairs!";

        }, 900);
    }
}


// Reset selected cards
function resetTurn() {

    firstCard = null;
    secondCard = null;
    lockBoard = false;
}


// Finish game
function endGame() {

    clearInterval(timerInterval);

    message.textContent = "All pairs found!";

    winMessage.classList.remove("hidden");

    finalResult.textContent =
        `You completed the game in ${moves} moves and ${timerElement.textContent}!`;
}


// Difficulty selection
levelButtons.forEach(button => {

    button.addEventListener("click", () => {

        startGame(button.dataset.level);

    });

});


// Restart game
restartBtn.addEventListener("click", () => {
    startGame(currentLevel);
});

playAgainBtn.addEventListener("click", () => {
    startGame(currentLevel);
});


// Start the first game
startGame("easy");
