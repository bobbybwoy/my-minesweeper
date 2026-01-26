// Game Variables
var smileyFaceImg = "🙂";
var frownFaceImg = "☹️";
var baseTileClass = "board__tile";
var freeTileClass = "board__tile--free";
var selectedTileClass = "board__tile--selected";
var minePlacedClass = "board__tile--mine-placed";
var tileFlagged = "board__tile--flagged";
var beginnerClass = "game__board--beginner";
var intermediateClass = "game__board--intermediate";
var expertClass = "game__board--expert";
var timeElapsed = 0;
var gameTimerId = 0;
var maxNoOfMines = 10;
var currentNumberOfMines = maxNoOfMines;
var actualMinesFlagged = 0;
var tilesCleared = 0;
var hasGameStarted = false;
var maxRow = 0, maxCol = 0;
var listOfMineLocations = [];
var maxNoOfTiles = maxRow * maxCol;
var gameLevel = 1;
var tiles;
// DOM Variables
var startBtn = document.querySelector("#startBtn");
var displayedTimer = document.querySelector(".display__timer");
var displayedScore = document.querySelector(".display__score");
var gameBoard = document.querySelector(".game__board");
var levelSelect = document.querySelector("#level-select");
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
var countAdjacentMines = function (row, col) {
    var numberOfMines = 0;
    // Top Left
    if (!((row - 1) < 1) || !((col - 1) > maxCol))
        numberOfMines += doesTileHaveAMine((row - 1), (col - 1)) ? 1 : 0;
    // Above
    if (!((row - 1) < 1))
        numberOfMines += doesTileHaveAMine((row - 1), col) ? 1 : 0;
    // Top Right
    if (!((row - 1)) || !((col + 1) > maxCol))
        numberOfMines += doesTileHaveAMine((row - 1), (col + 1)) ? 1 : 0;
    // Right
    if (!((col + 1) > maxCol))
        numberOfMines += doesTileHaveAMine(row, (col + 1)) ? 1 : 0;
    // Bottom Right
    if (!((row + 1) > maxRow) || !((col + 1) > maxCol))
        numberOfMines += doesTileHaveAMine((row + 1), (col + 1)) ? 1 : 0;
    // Below
    if (!((row + 1) > maxRow))
        numberOfMines += doesTileHaveAMine((row + 1), col) ? 1 : 0;
    // Bottom Left
    if (!((row + 1) > maxRow) || !((col - 1) < 1))
        numberOfMines += doesTileHaveAMine((row + 1), (col - 1)) ? 1 : 0;
    // Left
    if (!((col - 1) < 1))
        numberOfMines += doesTileHaveAMine(row, (col - 1)) ? 1 : 0;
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
    if (row < 1 || row > maxRow || col < 1 || col > maxCol)
        return;
    // Leave the function, if a Mine is on the tile
    if (doesTileHaveAMine(row, col))
        return;
    // Check if the tile in that location has already been selected
    if (hasTileAlreadyBeenSelected(row, col))
        return;
    var tile = findTile(row, col);
    var adjacentMineClass = getNoOfAdjacentMinesClass(row, col);
    tile === null || tile === void 0 ? void 0 : tile.classList.remove(freeTileClass);
    tile === null || tile === void 0 ? void 0 : tile.classList.add(selectedTileClass);
    if (adjacentMineClass)
        tile === null || tile === void 0 ? void 0 : tile.classList.add(adjacentMineClass);
    tilesCleared++;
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
var clickEvent = function (event) {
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
            removeEventListenerFromTiles();
        }
        else {
            markSurroundingTilesAsSelected(row, col);
            markTile(row, col);
        }
    }
    if (tilesCleared === (maxNoOfTiles - currentNumberOfMines - actualMinesFlagged)) {
        stopTimer();
        removeEventListenerFromTiles();
    }
};
var rightClickEvent = function (event) {
    event.preventDefault();
    var targetElement = event.target;
    var _a = getRowAndColumn(targetElement), row = _a[0], col = _a[1];
    if (!hasGameStarted)
        return;
    if (!targetElement.classList.contains(selectedTileClass)) {
        // If the tile selected is a mine, and has not been flagged, subtract 1 from
        // the current number of mines, otherwise add 1...
        if (doesTileHaveAMine(row, col)) {
            if (targetElement.classList.contains(tileFlagged)) {
                currentNumberOfMines++;
                if (currentNumberOfMines > maxNoOfMines)
                    currentNumberOfMines = maxNoOfMines;
                actualMinesFlagged--;
                if (actualMinesFlagged < 0)
                    actualMinesFlagged = 0;
            }
            else {
                currentNumberOfMines--;
                if (currentNumberOfMines < 0)
                    currentNumberOfMines = 0;
                actualMinesFlagged++;
                if (actualMinesFlagged > maxNoOfMines)
                    actualMinesFlagged = maxNoOfMines;
            }
        }
        displayedScore.innerText = currentNumberOfMines.toString();
        targetElement.classList.toggle(tileFlagged);
    }
};
// Functions
var resetTiles = function () {
    gameBoard.innerHTML = "";
    switch (gameLevel) {
        case 1:
            maxRow = 9;
            maxCol = 9;
            maxNoOfMines = 10;
            break;
        case 2:
            maxRow = 16;
            maxCol = 16;
            maxNoOfMines = 40;
            break;
        case 3:
            maxRow = 16;
            maxCol = 30;
            maxNoOfMines = 99;
            break;
        default:
            maxRow = 9;
            maxCol = 9;
            maxNoOfMines = 10;
    }
    maxNoOfTiles = maxRow * maxCol;
    currentNumberOfMines = maxNoOfMines;
    for (var i = 0; i < maxRow; i++) {
        for (var j = 0; j < maxCol; j++) {
            var tile = document.createElement("div");
            tile.id = "".concat((i + 1) <= 9 ? ("0" + (i + 1)) : (i + 1), "/").concat((j + 1) <= 9 ? ("0" + (j + 1)) : (j + 1));
            tile.className = "".concat(baseTileClass, " ").concat(freeTileClass);
            tile.addEventListener("click", clickEvent);
            tile.addEventListener("contextmenu", rightClickEvent);
            gameBoard.appendChild(tile);
        }
    }
    tiles = document.querySelectorAll(".board__tile");
};
var resetTimer = function () {
    stopTimer();
    timeElapsed = 0;
    displayedTimer.innerText = timeElapsed.toString();
};
var resetScore = function () {
    currentNumberOfMines = maxNoOfMines;
    tilesCleared = 0;
    displayedScore.innerText = currentNumberOfMines.toString();
};
var generateMines = function () {
    var mineRow = 0, mineCol = 0;
    while (listOfMineLocations.length !== maxNoOfMines) {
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
    // Top Left
    markTile((row - 1), (col - 1));
    // Above
    markTile((row - 1), col);
    // Top Right
    markTile((row - 1), (col + 1));
    // Right
    markTile(row, (col + 1));
    // Bottom Right
    markTile((row + 1), (col + 1));
    // Below
    markTile((row + 1), col);
    // Bottom Left
    markTile((row + 1), (col - 1));
    // Left
    markTile(row, (col - 1));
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
var removeEventListenerFromTiles = function () {
    for (var _i = 0, _a = tiles; _i < _a.length; _i++) {
        var tile = _a[_i];
        tile.removeEventListener("click", clickEvent);
        tile.removeEventListener("contextmenu", rightClickEvent);
    }
};
var gameReset = function () {
    resetTiles();
    resetScore();
    resetTimer();
    startBtn.innerText = smileyFaceImg;
    listOfMineLocations = [];
    hasGameStarted = false;
};
/* Event Listeners */
startBtn.addEventListener("click", function () {
    gameReset();
});
levelSelect.addEventListener("change", function () {
    gameLevel = levelSelect.selectedIndex + 1;
    gameBoard.className = "";
    gameBoard.classList.add("game__board");
    gameBoard.classList.add("board");
    gameBoard.classList.add("press-start-2p-regular");
    switch (gameLevel) {
        case 1:
            gameBoard.classList.add(beginnerClass);
            break;
        case 2:
            gameBoard.classList.add(intermediateClass);
            break;
        case 3:
            gameBoard.classList.add(expertClass);
            break;
        default:
            gameBoard.classList.add(beginnerClass);
    }
    gameReset();
});
/* Main entrypoint */
gameReset();
