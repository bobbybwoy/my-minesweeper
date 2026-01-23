// Game Variables
const smileyFaceImg = "🙂";
const defaultSquareClasses = "board__square board__square--free";
let timeElapsed = 0;
let currentNumberOfMines = 10;

// DOM Variables
const startBtn = document.querySelector<HTMLDivElement>("#startBtn");
const displayedTimer = document.querySelector<HTMLDivElement>(".display__timer");
const displayedScore = document.querySelector<HTMLDivElement>(".display__score");
const squares = document.querySelectorAll<HTMLDivElement>(".board__square");

// Functions
const resetSquares = () => {
    for (const square of squares!) {
        square!.className = defaultSquareClasses;
        square!.innerText = "";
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
    resetSquares();
    resetScore();
    resetTimer();
    startBtn!.innerText = smileyFaceImg;
});

for (const square of squares!) {
    // Square Right-Click to toggle flag
    square.addEventListener("contextmenu", (event) => {
        event.preventDefault();
        event.target!.classList.toggle("board__square--flagged");
    });
}