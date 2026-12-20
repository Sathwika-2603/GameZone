
const searchInput = document.getElementById("searchInput");
const gameCards = document.querySelectorAll(".game-card");
const filterButtons = document.querySelectorAll(".filter-btn");
const noResults = document.getElementById("noResults");

let selectedCategory = "all";

// Filter and search games
function filterGames() {
    const searchText = searchInput.value.toLowerCase();
    let visibleCount = 0;

    gameCards.forEach(function(card) {
        const gameName = card.querySelector("h3").textContent.toLowerCase();
        const gameDescription = card.querySelector("p").textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch =
            gameName.includes(searchText) ||
            gameDescription.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.hidden = false;
            visibleCount++;
        } else {
            card.hidden = true;
        }
    });

    noResults.hidden = visibleCount !== 0;
}

// Search input
searchInput.addEventListener("input", filterGames);

// Category filter buttons
filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        selectedCategory = button.dataset.category;

        filterGames();
    });
});

// Play buttons
document.querySelectorAll(".play-btn").forEach(function(button) {
    button.addEventListener("click", function() {
        const gameName = button.dataset.game;
        playGame(gameName);
    });
});

// Navigate to games
function playGame(gameName) {

    if (gameName === "Tic Tac Toe") {
        window.location.href = "games/tic-tac-toe/index.html";
    }

    else if (gameName === "Memory Match") {
        window.location.href = "games/memory-match/index.html";
    }

    else if (gameName === "Snake Game") {
        window.location.href = "games/snake-game/index.html";
    }

    else if (gameName === "Number Guess") {
        window.location.href = "games/number-guess/index.html";
    }
}
// Current year in footer
document.getElementById("year").textContent =
    new Date().getFullYear();

// ==================================
// RECENTLY PLAYED GAMES
// ==================================

const recentGamesContainer = document.getElementById("recentGames");

const gameDetails = {
    "Tic Tac Toe": {
        icon: "❌",
        link: "games/tic-tac-toe/index.html"
    },

    "Memory Match": {
        icon: "🧠",
        link: "games/memory-match/index.html"
    },

    "Snake Game": {
        icon: "🐍",
        link: "games/snake-game/index.html"
    },

    "Number Guess": {
        icon: "🔢",
        link: "games/number-guess/index.html"
    }
};

// Save recently played game
document.addEventListener("click", function(event) {

    const button = event.target.closest(".play-btn");

    if (!button) return;

    const gameName = button.dataset.game;

    if (!gameDetails[gameName]) return;

    let recentGames = JSON.parse(
        localStorage.getItem("recentGames") || "[]"
    );

    // Remove duplicate entry
    recentGames = recentGames.filter(
        game => game !== gameName
    );

    // Add latest game at the beginning
    recentGames.unshift(gameName);

    // Keep only the latest 4 games
    recentGames = recentGames.slice(0, 4);

    localStorage.setItem(
        "recentGames",
        JSON.stringify(recentGames)
    );

}, true);

// Display recently played games
function displayRecentGames() {

    const recentGames = JSON.parse(
        localStorage.getItem("recentGames") || "[]"
    );

    recentGamesContainer.innerHTML = "";

    if (recentGames.length === 0) {
        recentGamesContainer.innerHTML =
            '<p id="recentEmpty">You haven\'t played any games yet. Start playing!</p>';
        return;
    }

    recentGames.forEach(function(gameName) {

        const game = gameDetails[gameName];

        if (!game) return;

        const card = document.createElement("a");

        card.href = game.link;
        card.className = "recent-card";

        const icon = document.createElement("span");
        icon.textContent = game.icon;

        const title = document.createElement("h3");
        title.textContent = gameName;

        card.appendChild(icon);
        card.appendChild(title);

        recentGamesContainer.appendChild(card);
    });
}

// Show recent games when homepage loads
displayRecentGames();
