// Game Variables
const smileyFaceImg = "🙂";
const defaultSquareClasses = "board__square board__square--free";
let timeElapsed = 0;
let currentScore = 0;

// DOM Variables
const startBtn = document.querySelector("#startBtn");
const displayedTimer = document.querySelector(".display__timer");
const displayedScore = document.querySelector(".display__score");
const squares = document.querySelectorAll(".board__square");

// Functions
const resetSquares = () => {
    for (const square of squares!) {
        square!.className = defaultSquareClasses;
        square!.innerText = "";
    }
};

const resetTimer = () => {
    timeElapsed = 0;
    displayedTimer!.innerText = timeElapsed;
};

const resetScore = () => {
    currentScore = 0;
    displayedScore!.innerText = currentScore;
};

// Event Listeners
startBtn!.addEventListener("click", () => {
    resetSquares();
    resetScore();
    resetTimer();
    startBtn!.innerText = smileyFaceImg;
});