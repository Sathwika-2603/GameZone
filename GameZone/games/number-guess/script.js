
const difficulty = document.getElementById("difficulty");
const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");

const message = document.getElementById("message");
const attemptsElement = document.getElementById("attempts");
const scoreElement = document.getElementById("score");

let secretNumber;
let attempts = 0;
let score = 0;
let maxNumber;
let gameOver = false;

function startGame() {
    maxNumber = Number(difficulty.value);

    secretNumber = Math.floor(Math.random() * maxNumber) + 1;

    attempts = 0;
    score = 0;
    gameOver = false;

    attemptsElement.textContent = attempts;
    scoreElement.textContent = score;

    guessInput.value = "";
    guessInput.min = 1;
    guessInput.max = maxNumber;
    guessInput.disabled = false;
    guessBtn.disabled = false;

    message.textContent =
        "Guess a number between 1 and " + maxNumber + "!";

    guessInput.focus();
}

function checkGuess() {
    if (gameOver) return;

    const guess = Number(guessInput.value);

    if (
        guessInput.value.trim() === "" ||
        !Number.isInteger(guess) ||
        guess < 1 ||
        guess > maxNumber
    ) {
        message.textContent =
            "Please enter a valid number between 1 and " + maxNumber + ".";
        return;
    }

    attempts++;
    attemptsElement.textContent = attempts;

    if (guess === secretNumber) {
        score = Math.max(10, 100 - (attempts - 1) * 10);
        scoreElement.textContent = score;

        message.textContent =
            "🎉 Correct! You guessed it in " + attempts + " attempts!";

        gameOver = true;
        guessInput.disabled = true;
        guessBtn.disabled = true;

    } else if (guess < secretNumber) {
        message.textContent = "📈 Too Low! Try a higher number.";

    } else {
        message.textContent = "📉 Too High! Try a lower number.";
    }

    guessInput.value = "";
    if (!gameOver) guessInput.focus();
}

guessBtn.addEventListener("click", checkGuess);

guessInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});

restartBtn.addEventListener("click", startGame);

difficulty.addEventListener("change", startGame);

startGame();
