// Game Variables
const smileyFaceImg = "🙂";
const defaultTileClasses = "board__tile board__tile--free";
let timeElapsed = 0;
let currentNumberOfMines = 10;

// DOM Variables
const startBtn = document.querySelector<HTMLDivElement>("#startBtn");
const displayedTimer = document.querySelector<HTMLDivElement>(".display__timer");
const displayedScore = document.querySelector<HTMLDivElement>(".display__score");
const tiles = document.querySelectorAll<HTMLDivElement>(".board__tile");

// Functions
const resettiles = () => {
    for (const tile of tiles!) {
        tile!.className = defaultTileClasses;
        tile!.innerText = "";
    }
};

const resetTimer = () => {
    timeElapsed = 0;
    displayedTimer!.innerText = timeElapsed.toString();
};

const resetScore = () => {
    currentNumberOfMines = 0;
    displayedScore!.innerText = currentNumberOfMines.toString();
};

/* Event Listeners */
startBtn!.addEventListener("click", () => {
    resettiles();
    resetScore();
    resetTimer();
    startBtn!.innerText = smileyFaceImg;
});

for (const tile of tiles!) {
    // Tile Right-Click to toggle flag
    tile.addEventListener("contextmenu", (event) => {
        event.preventDefault();
        event.target!.classList.toggle("board__tile--flagged");
    });
}