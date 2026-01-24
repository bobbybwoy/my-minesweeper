// Game Variables
var smileyFaceImg = "🙂";
var defaultTileClasses = "board__tile board__tile--free";
var timeElapsed = 0;
var currentNumberOfMines = 10;
// DOM Variables
var startBtn = document.querySelector("#startBtn");
var displayedTimer = document.querySelector(".display__timer");
var displayedScore = document.querySelector(".display__score");
var tiles = document.querySelectorAll(".board__tile");
// Functions
var resettiles = function () {
    for (var _i = 0, _a = tiles; _i < _a.length; _i++) {
        var tile = _a[_i];
        tile.className = defaultTileClasses;
        tile.innerText = "";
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
    resettiles();
    resetScore();
    resetTimer();
    startBtn.innerText = smileyFaceImg;
});
for (var _i = 0, _a = tiles; _i < _a.length; _i++) {
    var tile = _a[_i];
    // Tile Right-Click to toggle flag
    tile.addEventListener("contextmenu", function (event) {
        event.preventDefault();
        event.target.classList.toggle("board__tile--flagged");
    });
}
