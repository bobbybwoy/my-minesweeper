// Game Variables
var smileyFaceImg = "🙂";
var frownFaceImg = "☹️";
var baseTileClass = "board__tile";
var freeTileClass = "board__tile--free";
var selectedTileClass = "board__tile--selected";
var minePlacedClass = "board__tile--mine-placed";
var tileFlagged = "board__tile--flagged";
var timeElapsed = 0;
var gameTimerId = 0;
var maxNoOfMines = 10;
var currentNumberOfMines = maxNoOfMines;
var minesFlagged = 0;
var tilesCleared = 0;
var hasGameStarted = false;
var maxRow = 9, maxCol = 9;
var listOfMineLocations = [];
var maxNoOfTiles = 0;
// DOM Variables
var startBtn = document.querySelector("#startBtn");
var displayedTimer = document.querySelector(".display__timer");
var displayedScore = document.querySelector(".display__score");
var tiles = document.querySelectorAll(".board__tile");
var gameBoard = document.querySelector(".game__board");
// Helper functions
var doesTileHaveAMine = function (row, col) {
    return listOfMineLocations.some(function (_a) {
        var mineRow = _a[0], mineCol = _a[1];
        return mineRow === row && mineCol === col;
    });
};
var findTile = function (row, col) {
    var tileId = "".concat(row <= 9 ? ("0" + row) : row, "/").concat(col <= 9 ? ("0" + col) : col);
    var indexFound = 0;
    // Attempt to use .find on NodeListOf<> but it does not exist as an instance method,
    // so need to use a forEach() instead. NOT HAPPY...
    tiles.forEach(function (tile, index) {
        if (tile.id === tileId) {
            indexFound = index;
        }
    });
    // return indexFound ? tiles.item(indexFound) : null;
    return tiles.item(indexFound);
};
var hasTileAlreadyBeenSelected = function (row, col) {
    return findTile(row, col).classList.contains(selectedTileClass);
};
var foundAMineAtTopLeft = function (row, col) {
    var mineRow = row - 1;
    var mineCol = col - 1;
    if (mineRow < 1 || mineCol < 1)
        return 0;
    return doesTileHaveAMine(mineRow, mineCol) ? 1 : 0;
};
var foundAMineAbove = function (row, col) {
    var mineRow = row - 1;
    if (mineRow < 1)
        return 0;
    return doesTileHaveAMine(mineRow, col) ? 1 : 0;
};
var foundAMineTopRight = function (row, col) {
    var mineRow = row - 1;
    var mineCol = col + 1;
    if (mineRow < 1 || mineCol > maxCol)
        return 0;
    return doesTileHaveAMine(mineRow, mineCol) ? 1 : 0;
};
var foundAMineOnTheRight = function (row, col) {
    var mineCol = col + 1;
    if (mineCol > maxCol)
        return 0;
    return doesTileHaveAMine(row, mineCol) ? 1 : 0;
};
var foundAMineAtBottomRight = function (row, col) {
    var mineRow = row + 1;
    var mineCol = col + 1;
    if (mineRow > maxRow || mineCol > maxCol)
        return 0;
    return doesTileHaveAMine(mineRow, mineCol) ? 1 : 0;
};
var foundAMineBelow = function (row, col) {
    var mineRow = row + 1;
    if (mineRow > maxRow)
        return 0;
    return doesTileHaveAMine(mineRow, col) ? 1 : 0;
};
var foundAMineAtBottomLeft = function (row, col) {
    var mineRow = row + 1;
    var mineCol = col - 1;
    if (mineRow > maxRow || mineCol < 1)
        return 0;
    return doesTileHaveAMine(mineRow, mineCol) ? 1 : 0;
};
var foundAMineOnTheLeft = function (row, col) {
    var mineCol = col - 1;
    if (mineCol < 1)
        return 0;
    return doesTileHaveAMine(row, mineCol) ? 1 : 0;
};
var countAdjacentMines = function (row, col) {
    var numberOfMines = 0;
    numberOfMines += foundAMineAtTopLeft(row, col);
    numberOfMines += foundAMineAbove(row, col);
    numberOfMines += foundAMineTopRight(row, col);
    numberOfMines += foundAMineOnTheRight(row, col);
    numberOfMines += foundAMineAtBottomRight(row, col);
    numberOfMines += foundAMineBelow(row, col);
    numberOfMines += foundAMineAtBottomLeft(row, col);
    numberOfMines += foundAMineOnTheLeft(row, col);
    return numberOfMines;
};
var getNoOfAdjacentMinesClass = function (row, col) {
    switch (countAdjacentMines(row, col)) {
        case 1: return "board__tileText--one";
        case 2: return "board__tileText--two";
        case 3: return "board__tileText--three";
        case 4: return "board__tileText--four";
        case 5: return "board__tileText--five";
        case 6: return "board__tileText--six";
        case 7: return "board__tileText--seven";
        case 8: return "board__tileText--eight";
        default: return "";
    }
};
var markTile = function (row, col) {
    var tile = findTile(row, col);
    var adjacentMineClass = getNoOfAdjacentMinesClass(row, col);
    tile === null || tile === void 0 ? void 0 : tile.classList.remove(freeTileClass);
    tile === null || tile === void 0 ? void 0 : tile.classList.add(selectedTileClass);
    if (adjacentMineClass)
        tile === null || tile === void 0 ? void 0 : tile.classList.add(adjacentMineClass);
};
var markTopLeftTile = function (row, col) {
    var topLeftRow = row - 1;
    var topLeftCol = col - 1;
    // Leave the function, out of bounds
    if (topLeftRow < 1 || topLeftCol < 1)
        return;
    // Leave the function, if a Mine is on the tile
    if (doesTileHaveAMine(topLeftRow, topLeftCol))
        return;
    // Check if the tile in that location has already been selected
    if (hasTileAlreadyBeenSelected(topLeftRow, topLeftCol))
        return;
    markTile(topLeftRow, topLeftCol);
};
var markTileAbove = function (row, col) {
    var topRow = row - 1;
    // Leave the function, out of bounds
    if (topRow < 1)
        return;
    // Leave the function if a mine is on the tile
    if (doesTileHaveAMine(topRow, col))
        return;
    if (hasTileAlreadyBeenSelected(topRow, col))
        return;
    markTile(topRow, col);
};
var markTopRightTile = function (row, col) {
    var topRightRow = row - 1;
    var topRightCol = col + 1;
    // Leave the function, out of bounds
    if (topRightRow < 1 || topRightCol > maxCol)
        return;
    // Leave the function if a mine is on the tile
    if (doesTileHaveAMine(topRightRow, topRightCol))
        return;
    if (hasTileAlreadyBeenSelected(topRightRow, topRightCol))
        return;
    markTile(topRightRow, topRightCol);
};
var markRightTile = function (row, col) {
    var rightCol = col + 1;
    // Leave the function, out of bounds
    if (rightCol > maxCol)
        return;
    // Leave the function if there is a mine
    if (doesTileHaveAMine(row, rightCol))
        return;
    if (hasTileAlreadyBeenSelected(row, rightCol))
        return;
    markTile(row, rightCol);
};
var markBottomRightTile = function (row, col) {
    var bottomRightRow = row + 1;
    var bottomRightCol = col + 1;
    // Leave the function, out of bounds
    if (bottomRightRow > maxRow || bottomRightCol > maxCol)
        return;
    // Leave the function if there is a mine
    if (doesTileHaveAMine(bottomRightRow, bottomRightCol))
        return;
    if (hasTileAlreadyBeenSelected(bottomRightRow, bottomRightCol))
        return;
    markTile(bottomRightRow, bottomRightCol);
};
var markTileBelow = function (row, col) {
    var bottomRow = row + 1;
    // Leave the function, out of bounds
    if (bottomRow > maxRow)
        return;
    // Leave the function if there is a mine
    if (doesTileHaveAMine(bottomRow, col))
        return;
    if (hasTileAlreadyBeenSelected(bottomRow, col))
        return;
    markTile(bottomRow, col);
};
var markBottomLeftTile = function (row, col) {
    var bottomLeftRow = row + 1;
    var bottomLeftCol = col - 1;
    // Leave the function, out of bounds
    if (bottomLeftRow > maxRow || bottomLeftCol < 1)
        return;
    // Leave the function, if there is a mine
    if (doesTileHaveAMine(bottomLeftRow, bottomLeftCol))
        return;
    if (hasTileAlreadyBeenSelected(bottomLeftRow, bottomLeftCol))
        return;
    markTile(bottomLeftRow, bottomLeftCol);
};
var markLeftTile = function (row, col) {
    var leftCol = col - 1;
    // Leave the function, out of bounds
    if (leftCol < 1)
        return;
    // Leave the function if there is a mine
    if (doesTileHaveAMine(row, leftCol))
        return;
    if (hasTileAlreadyBeenSelected(row, leftCol))
        return;
    markTile(row, leftCol);
};
var getRowAndColumn = function (targetElement) {
    var _a = targetElement.id.split("/"), row = _a[0], col = _a[1];
    if (!row || !col)
        return [0, 0];
    return [parseInt(row), parseInt(col)];
};
var startTimer = function () {
    gameTimerId = setInterval(function () {
        timeElapsed++;
        displayedTimer.innerText = timeElapsed.toString();
    }, 1000);
};
var stopTimer = function () {
    clearInterval(gameTimerId);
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
    stopTimer();
    timeElapsed = 0;
    displayedTimer.innerText = timeElapsed.toString();
};
var resetScore = function () {
    currentNumberOfMines = 10;
    displayedScore.innerText = currentNumberOfMines.toString();
};
var generateMines = function () {
    var mineRow = 0, mineCol = 0;
    while (listOfMineLocations.length !== currentNumberOfMines) {
        mineRow = Math.ceil(Math.random() * maxRow);
        mineCol = Math.ceil(Math.random() * maxCol);
        if (!hasTileAlreadyBeenSelected(mineRow, mineCol)) {
            if (!listOfMineLocations.some(function (_a) {
                var row = _a[0], col = _a[1];
                return row === mineRow && col === mineCol;
            })) {
                listOfMineLocations.push([mineRow, mineCol]);
            }
        }
    }
};
var markSurroundingTilesAsSelected = function (row, col) {
    markTopLeftTile(row, col);
    markTileAbove(row, col);
    markTopRightTile(row, col);
    markRightTile(row, col);
    markBottomRightTile(row, col);
    markTileBelow(row, col);
    markBottomLeftTile(row, col);
    markLeftTile(row, col);
};
var markMinesPlaces = function () {
    for (var _i = 0, listOfMineLocations_1 = listOfMineLocations; _i < listOfMineLocations_1.length; _i++) {
        var _a = listOfMineLocations_1[_i], row = _a[0], col = _a[1];
        var tile = findTile(row, col);
        if (!tile.classList.contains(tileFlagged))
            tile.classList.add(minePlacedClass);
    }
};
var setTile = function (row, col) {
    if (row < 1 || row > maxRow || col < 1 || col > maxRow)
        return;
    var tile = findTile(row, col);
    var adjacentMineClass = getNoOfAdjacentMinesClass(row, col);
    if (adjacentMineClass)
        tile === null || tile === void 0 ? void 0 : tile.classList.add(adjacentMineClass);
};
var setTheNumberOfAdjacentMines = function (row, col) {
    // Top left
    setTile((row - 1), (col - 1));
    // Above
    setTile((row - 1), col);
    // Top right
    setTile((row + 1), (col + 1));
    // Right
    setTile(row, (col + 1));
    // Bottom Right
    setTile((row + 1), (col + 1));
    // Below
    setTile((row + 1), col);
    // Bottom left
    setTile((row + 1), (col - 1));
    // Left
    setTile(row, (col - 1));
};
var gameReset = function () {
    resetTiles();
    resetScore();
    resetTimer();
    listOfMineLocations = [[1, 1]];
    startBtn.innerText = smileyFaceImg;
    hasGameStarted = false;
};
/* Event Listeners */
startBtn.addEventListener("click", function () {
    gameReset();
});
for (var _i = 0, _a = tiles; _i < _a.length; _i++) {
    var tile = _a[_i];
    // Tile Left-Click to select a tile
    tile.addEventListener("click", function (event) {
        // As event.target what type element it is, it has been cast
        // as an HTMLDivElement because that was is contained in the
        // game board.
        var targetElement = event.target;
        var _a = getRowAndColumn(targetElement), row = _a[0], col = _a[1];
        // If you've selected the tile this will not be true the first
        if (targetElement.classList.contains(selectedTileClass))
            return;
        // If this is the first click then,
        if (!hasGameStarted) {
            markSurroundingTilesAsSelected(row, col);
            markTile(row, col);
            generateMines();
            setTheNumberOfAdjacentMines(row, col);
            startTimer();
            hasGameStarted = true;
        }
        else {
            // Otherwise, if the tile is flagged, ignore it
            if (targetElement.classList.contains(tileFlagged))
                return;
            //  If the tile selected contains a mine
            if (doesTileHaveAMine(row, col)) {
                stopTimer();
                markMinesPlaces();
                startBtn.innerText = frownFaceImg;
                hasGameStarted = false;
            }
            else {
                markSurroundingTilesAsSelected(row, col);
                markTile(row, col);
            }
        }
    });
    // Tile Right-Click to toggle flag
    tile.addEventListener("contextmenu", function (event) {
        event.preventDefault();
        var targetElement = event.target;
        var _a = getRowAndColumn(targetElement), row = _a[0], col = _a[1];
        if (!hasGameStarted)
            return;
        // if (hasGameStarted && !targetElement.classList.contains(selectedTileClass)) {
        if (!targetElement.classList.contains(selectedTileClass)) {
            // If the tile selected is a mine, and has not been flagged, subtract 1 from
            // the current number of mines, otherwise add 1...
            if (doesTileHaveAMine(row, col)) {
                if (targetElement.classList.contains(tileFlagged)) {
                    currentNumberOfMines++;
                    if (currentNumberOfMines > maxNoOfMines)
                        currentNumberOfMines = maxNoOfMines;
                }
                else {
                    currentNumberOfMines--;
                    if (currentNumberOfMines < 0)
                        currentNumberOfMines = 0;
                }
            }
            displayedScore.innerText = currentNumberOfMines.toString();
            targetElement.classList.toggle(tileFlagged);
        }
    });
}
// This will be entry point...
gameReset();
