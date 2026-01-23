// Game Variables
var smileyFaceImg = "🙂";
var defaultSquareClasses = "board__square board__square--free";
var timeElapsed = 0;
var currentNumberOfMines = 10;
// DOM Variables
var startBtn = document.querySelector("#startBtn");
var displayedTimer = document.querySelector(".display__timer");
var displayedScore = document.querySelector(".display__score");
var squares = document.querySelectorAll(".board__square");
// Functions
var resetSquares = function () {
    for (var _i = 0, _a = squares; _i < _a.length; _i++) {
        var square = _a[_i];
        square.className = defaultSquareClasses;
        square.innerText = "";
    }
};
var resetTimer = function () {
    timeElapsed = 0;
    displayedTimer.innerText = timeElapsed.toString();
};
var resetScore = function () {
    currentNumberOfMines = 0;
    displayedScore.innerText = currentNumberOfMines.toString();
};
/* Event Listeners */
startBtn.addEventListener("click", function () {
    resetSquares();
    resetScore();
    resetTimer();
    startBtn.innerText = smileyFaceImg;
});
for (var _i = 0, _a = squares; _i < _a.length; _i++) {
    var square = _a[_i];
    // Square Right-Click to toggle flag
    square.addEventListener("contextmenu", function (event) {
        event.preventDefault();
        event.target.classList.toggle("board__square--flagged");
    });
}
