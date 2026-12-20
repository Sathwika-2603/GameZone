
const cells = document.querySelectorAll(".cell");

const modeScreen = document.getElementById("modeScreen");
const gameScreen = document.getElementById("gameScreen");

const statusText = document.getElementById("status");

const scoreXElement = document.getElementById("scoreX");
const scoreOElement = document.getElementById("scoreO");

const labelX = document.getElementById("labelX");
const labelO = document.getElementById("labelO");

const restartBtn = document.getElementById("restartBtn");
const modeBtn = document.getElementById("modeBtn");

const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let board = ["", "", "", "", "", "", "", "", ""];

let currentPlayer = "X";
let gameMode = "two";
let gameActive = true;
let computerThinking = false;

let scoreX = 0;
let scoreO = 0;
let computerTimer = null;


// Start selected game mode
function startGame(mode) {

    gameMode = mode;

    modeScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");

    if (gameMode === "computer") {
        labelX.textContent = "You (X)";
        labelO.textContent = "Computer (O)";
    } else {
        labelX.textContent = "Player X";
        labelO.textContent = "Player O";
    }

    restartGame();
}


// Handle player clicks
cells.forEach(cell => {

    cell.addEventListener("click", () => {

        const index = Number(cell.dataset.index);

        if (
            !gameActive ||
            computerThinking ||
            board[index] !== ""
        ) {
            return;
        }

        makeMove(index, currentPlayer);

        if (!gameActive) return;

        if (gameMode === "computer") {

            computerThinking = true;
            statusText.textContent = "Computer is thinking...";

            computerTimer = setTimeout(() => {
                computerMove();
            }, 600);

        } else {

            currentPlayer = currentPlayer === "X" ? "O" : "X";

            statusText.textContent =
                `Player ${currentPlayer}'s Turn`;
        }

    });

});


// Place a move on the board
function makeMove(index, player) {

    board[index] = player;

    cells[index].textContent = player;
    cells[index].classList.add(player.toLowerCase());
    cells[index].disabled = true;

    checkWinner(player);
}


// Check winning combinations and draw
function checkWinner(player) {

    for (let pattern of winningPatterns) {

        const [a, b, c] = pattern;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {

            pattern.forEach(index => {
                cells[index].classList.add("winner");
            });

            gameActive = false;

            if (player === "X") {
                scoreX++;
                scoreXElement.textContent = scoreX;
            } else {
                scoreO++;
                scoreOElement.textContent = scoreO;
            }

            if (gameMode === "computer") {
                statusText.textContent =
                    player === "X"
                    ? "🎉 You Win!"
                    : "🤖 Computer Wins!";
            } else {
                statusText.textContent =
                    `🎉 Player ${player} Wins!`;
            }

            return true;
        }
    }

    if (!board.includes("")) {

        gameActive = false;
        statusText.textContent = "🤝 It's a Draw!";

        return true;
    }

    return false;
}


// Computer chooses its move
function computerMove() {

    if (!gameActive) {
        computerThinking = false;
        return;
    }

    const move = chooseComputerMove();

    computerThinking = false;
    computerTimer = null;

    if (move !== -1) {
        makeMove(move, "O");
    }

    if (gameActive) {
        currentPlayer = "X";
        statusText.textContent = "Your Turn (X)";
    }
}


// Find an available winning or blocking move
function findWinningMove(player) {

    for (let pattern of winningPatterns) {

        const [a, b, c] = pattern;

        const positions = [a, b, c];

        const filled = positions.filter(
            index => board[index] === player
        ).length;

        const empty = positions.filter(
            index => board[index] === ""
        );

        if (filled === 2 && empty.length === 1) {
            return empty[0];
        }
    }

    return -1;
}


// Computer decision-making
function chooseComputerMove() {

    // 1. Win if possible
    let move = findWinningMove("O");

    if (move !== -1) return move;

    // 2. Block player's winning move
    move = findWinningMove("X");

    if (move !== -1) return move;

    // 3. Take the centre
    if (board[4] === "") return 4;

    // 4. Take an available corner
    const corners = [0, 2, 6, 8];

    const availableCorners = corners.filter(
        index => board[index] === ""
    );

    if (availableCorners.length > 0) {
        return availableCorners[
            Math.floor(Math.random() * availableCorners.length)
        ];
    }

    // 5. Choose any remaining square
    const availableMoves = board
        .map((value, index) => value === "" ? index : -1)
        .filter(index => index !== -1);

    if (availableMoves.length > 0) {
        return availableMoves[
            Math.floor(Math.random() * availableMoves.length)
        ];
    }

    return -1;
}


// Restart current round
function restartGame() {

    clearTimeout(computerTimer);
    computerTimer = null;

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";
    gameActive = true;
    computerThinking = false;

    cells.forEach(cell => {

        cell.textContent = "";
        cell.disabled = false;

        cell.classList.remove("x", "o", "winner");
    });

    statusText.textContent =
        gameMode === "computer"
        ? "Your Turn (X)"
        : "Player X's Turn";
}


// Return to mode selection
function changeMode() {

    clearTimeout(computerTimer);
    computerTimer = null;

    scoreX = 0;
    scoreO = 0;

    scoreXElement.textContent = "0";
    scoreOElement.textContent = "0";

    restartGame();

    gameScreen.classList.add("hidden");
    modeScreen.classList.remove("hidden");
}


restartBtn.addEventListener("click", restartGame);
modeBtn.addEventListener("click", changeMode);
