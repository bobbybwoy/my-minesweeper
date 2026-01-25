// Game Variables
var smileyFaceImg = "🙂";
var frownFaceImg = "☹️";
var baseTileClass = "board__tile";
var freeTileClass = "board__tile--free";
var selectedTileClass = "board__tile--selected";
var bombPlacedClass = "board__tile--bomb-placed";
var timeElapsed = 0;
var currentNumberOfMines = 10;
var hasGameStarted = false;
var maxRow = 9, maxCol = 9;
// let listOfBombLocations: [[:number, :number]];
var listOfBombLocations = [];
// DOM Variables
var startBtn = document.querySelector("#startBtn");
var displayedTimer = document.querySelector(".display__timer");
var displayedScore = document.querySelector(".display__score");
var tiles = document.querySelectorAll(".board__tile");
// Helper functions
var doesTileHaveABomb = function (row, col) {
    return listOfBombLocations.some(function (_a) {
        var bombRow = _a[0], bombCol = _a[1];
        return bombRow === row && bombCol === col;
    });
};
var findTile = function (row, col) {
    var tileId = "".concat(row <= 9 ? ("0" + row) : row, "/").concat(col <= 9 ? ("0" + col) : col);
    // Attempt to use .find on NodeListOf<> but it does not exist as an instance method,
    // so need to use a forEach() instead.
    tiles.forEach(function (tile) {
        if (tile.id === tileId)
            return tile;
    });
    return null; // This is unlikely but it is necesary for completeness
};
var hasTileAlreadyBeenSelected = function (row, col) {
    return findTile(row, col).classList.contains(selectedTileClass);
};
var markTopLeftTile = function (row, col) {
    var topLeftRow = row - 1;
    var topLeftCol = col - 1;
    // Leave the function, out of bounds
    if (topLeftRow < 1 || topLeftCol < 1)
        return;
    // Leave the function, if a bomb is on the tile
    if (doesTileHaveABomb(topLeftRow, topLeftCol))
        return;
    // Check if the tile in that location has already been selected
    if (hasTileAlreadyBeenSelected(topLeftRow, topLeftCol))
        return;
    console.log("Marking top left tile at ".concat(topLeftRow, ", ").concat(topLeftCol));
};
var markTileAbove = function (row, col) {
    var topRow = row - 1;
    // Leave the function, out of bounds
    if (topRow < 1)
        return;
    // Leave the function if a bomb is on the tile
    if (doesTileHaveABomb(topRow, col))
        return;
    if (hasTileAlreadyBeenSelected(topRow, col))
        return;
    console.log("Marking tile above at ".concat(topRow, ", ").concat(col));
};
var markTopRightTile = function (row, col) {
    var topRightRow = row - 1;
    var topRightCol = col + 1;
    // Leave the function, out of bounds
    if (topRightRow < 1 || topRightCol > maxCol)
        return;
    // Leave the function if a bomb is on the tile
    if (doesTileHaveABomb(topRightRow, topRightCol))
        return;
    if (hasTileAlreadyBeenSelected(topRightRow, topRightCol))
        return;
    console.log("Marking top left tile at ".concat(topRightRow, ", ").concat(topRightCol));
};
var markRightTile = function (row, col) {
    var rightCol = col + 1;
    // Leave the function, out of bounds
    if (rightCol > maxCol)
        return;
    // Leave the function if there is a bomb
    if (doesTileHaveABomb(row, rightCol))
        return;
    if (hasTileAlreadyBeenSelected(row, rightCol))
        return;
    console.log("Marking right tile at ".concat(row, ", ").concat(rightCol));
};
var markBottomRightTile = function (row, col) {
    var bottomRightRow = row + 1;
    var bottomRightCol = col + 1;
    // Leave the function, out of bounds
    if (bottomRightRow > maxRow || bottomRightCol > maxCol)
        return;
    // Leave the function if there is a bomb
    if (doesTileHaveABomb(bottomRightRow, bottomRightCol))
        return;
    if (hasTileAlreadyBeenSelected(bottomRightRow, bottomRightCol))
        return;
    console.log("Marking bottom right tile at ".concat(bottomRightRow, ", ").concat(bottomRightCol));
};
var markTileBelow = function (row, col) {
    var bottomRow = row + 1;
    // Leave the function, out of bounds
    if (bottomRow > maxRow)
        return;
    // Leave the function if there is a bomb
    if (doesTileHaveABomb(bottomRow, col))
        return;
    if (hasTileAlreadyBeenSelected(bottomRow, col))
        return;
    console.log("Marking tile below at ".concat(bottomRow, ", ").concat(col));
};
var markBottomLeftTile = function (row, col) {
    var bottomLeftRow = row + 1;
    var bottomLeftCol = col - 1;
    // Leave the function, out of bounds
    if (bottomLeftRow > maxRow || bottomLeftCol < 1)
        return;
    // Leave the function, if there is a bomb
    if (doesTileHaveABomb(bottomLeftRow, bottomLeftCol))
        return;
    if (hasTileAlreadyBeenSelected(bottomLeftRow, bottomLeftCol))
        return;
    console.log("Marking bottom left tile at ".concat(bottomLeftRow, ", ").concat(bottomLeftCol));
};
var markLeftTile = function (row, col) {
    var leftCol = col - 1;
    // Leave the function, out of bounds
    if (leftCol < 1)
        return;
    // Leave the function if there is a bomb
    if (doesTileHaveABomb(row, leftCol))
        return;
    if (hasTileAlreadyBeenSelected(row, leftCol))
        return;
    console.log("Marking left tile at ".concat(row, ", ").concat(leftCol));
};
var getRowAndColumn = function (targetElement) {
    var _a = targetElement.id.split("/"), row = _a[0], col = _a[1];
    if (!row || !col)
        return [0, 0];
    return [parseInt(row), parseInt(col)];
};
// Functions
var resetTiles = function () {
    for (var _i = 0, _a = tiles; _i < _a.length; _i++) {
        var tile = _a[_i];
        tile.className = "".concat(baseTileClass, " ").concat(freeTileClass);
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
var markTilesAsSelected = function (row, col) {
    markTopLeftTile(row, col);
    markTileAbove(row, col);
    markTopRightTile(row, col);
    markRightTile(row, col);
    markBottomRightTile(row, col);
    markTileBelow(row, col);
    markBottomLeftTile(row, col);
    markLeftTile(row, col);
};
/* Event Listeners */
startBtn.addEventListener("click", function () {
    resetTiles();
    resetScore();
    resetTimer();
    startBtn.innerText = smileyFaceImg;
    hasGameStarted = false;
});
for (var _i = 0, _a = tiles; _i < _a.length; _i++) {
    var tile = _a[_i];
    // Tile Left-Click to select a tile
    tile.addEventListener("click", function (event) {
        console.log("Left click detected");
        // As event.target what type element it is, it has been cast
        // as an HTMLDivElement because that was is contained in the
        // game board.
        var targetElement = event.target;
        // If you've selected the tile this will not be true the first
        if (targetElement.classList.contains(selectedTileClass))
            return;
        // If this is the first click then,
        if (!hasGameStarted) {
            console.log("Game now started");
            // 1. Mark the tiles as selected
            // markSurroundingTilesAsSelected();
            targetElement.classList.remove(freeTileClass);
            targetElement.classList.add(selectedTileClass);
            // 2. Generate the bombs on tiles, except on the first tiles
            // 3. Start the timer
            hasGameStarted = true;
        }
        else {
            // Otherwise,
            //  If the tile selected contains a bomb
            //   1. Stop the timer
            //   2. Mark the tiles as selected
            //   3. Place the bombs on tiles that have not been flagged 
            //  Otherwise 
            //   1. Mark the tiles as selected
            //   2. Calculate the adjacent bombs
            //   3. Update the adjacent tiles with the number of bombs
        }
    });
    // Tile Right-Click to toggle flag
    tile.addEventListener("contextmenu", function (event) {
        event.preventDefault();
        var targetElement = event.target;
        if (hasGameStarted && !targetElement.classList.contains(selectedTileClass)) {
            // If the tile selected is a bomb, and has not been flagged, subtract 1 from
            // the current number of bombs
            // If the title selected is a bomb, and has been flagged, add 1 to the
            // current number of bombs
            targetElement.classList.toggle("board__tile--flagged");
        }
    });
}
