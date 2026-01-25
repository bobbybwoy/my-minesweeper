// Game Variables
const smileyFaceImg = "🙂";
const frownFaceImg = "☹️";
const baseTileClass = "board__tile";
const freeTileClass = "board__tile--free";
const selectedTileClass = "board__tile--selected";
const minePlacedClass = "board__tile--mine-placed";
const tileFlagged = "board__tile--flagged";
let timeElapsed = 0;
let gameTimerId: number = 0;
let maxNoOfMines = 10;
let currentNumberOfMines = maxNoOfMines;
let minesFlagged = 0;
let tilesCleared = 0;
let hasGameStarted = false;
let maxRow = 9, maxCol = 9;
let listOfMineLocations: number[][] = [];
let maxNoOfTiles = 0;

// DOM Variables
const startBtn = document.querySelector<HTMLDivElement>("#startBtn");
const displayedTimer = document.querySelector<HTMLDivElement>(".display__timer");
const displayedScore = document.querySelector<HTMLDivElement>(".display__score");
const tiles = document.querySelectorAll<HTMLDivElement>(".board__tile");
const gameBoard = document.querySelector<HTMLDivElement>(".game__board");

// Helper functions
const doesTileHaveAMine = (row: number, col: number): boolean => {
    return listOfMineLocations.some(([mineRow, mineCol]) => mineRow === row && mineCol === col);
};

const findTile = (row: number, col: number): HTMLDivElement | null => {
    const tileId = `${row <= 9 ? ("0" + row) : row}/${col <= 9 ? ("0" + col) : col}`;
    let indexFound = 0;

    // Attempt to use .find on NodeListOf<> but it does not exist as an instance method,
    // so need to use a forEach() instead. NOT HAPPY...
    tiles.forEach((tile, index) => {
        if (tile.id === tileId) {
            indexFound = index;
        }
    });

    // return indexFound ? tiles.item(indexFound) : null;
    return tiles.item(indexFound);
}

const hasTileAlreadyBeenSelected = (row: number, col: number) => {
    return findTile(row, col)!.classList.contains(selectedTileClass);
}

const foundAMineAtTopLeft = (row: number, col: number): number => {
    const mineRow = row - 1;
    const mineCol = col - 1;

    if (mineRow < 1 || mineCol < 1) return 0;

    return doesTileHaveAMine(mineRow, mineCol) ? 1 : 0;
};

const foundAMineAbove = (row: number, col: number): number => {
    const mineRow = row - 1;

    if (mineRow < 1) return 0;

    return doesTileHaveAMine(mineRow, col) ? 1 : 0;
};

const foundAMineTopRight = (row: number, col: number): number => {
    const mineRow = row - 1;
    const mineCol = col + 1;

    if (mineRow < 1 || mineCol > maxCol) return 0;

    return doesTileHaveAMine(mineRow, mineCol) ? 1 : 0;
};

const foundAMineOnTheRight = (row: number, col: number): number => {
    const mineCol = col + 1;

    if (mineCol > maxCol) return 0;

    return doesTileHaveAMine(row, mineCol) ? 1 : 0;
};

const foundAMineAtBottomRight = (row: number, col: number): number => {
    const mineRow = row + 1;
    const mineCol = col + 1;

    if (mineRow > maxRow || mineCol > maxCol) return 0;

    return doesTileHaveAMine(mineRow, mineCol) ? 1 : 0;
};

const foundAMineBelow = (row: number, col: number): number => {
    const mineRow = row + 1;

    if (mineRow > maxRow) return 0;

    return doesTileHaveAMine(mineRow, col) ? 1 : 0;
};

const foundAMineAtBottomLeft = (row: number, col: number): number => {
    const mineRow = row + 1;
    const mineCol = col - 1;

    if (mineRow > maxRow || mineCol < 1) return 0;

    return doesTileHaveAMine(mineRow, mineCol) ? 1 : 0;
};

const foundAMineOnTheLeft = (row: number, col: number): number => {
    const mineCol = col - 1;

    if (mineCol < 1) return 0;

    return doesTileHaveAMine(row, mineCol) ? 1 : 0;
};

const countAdjacentMines = (row: number, col: number): number => {
    let numberOfMines = 0;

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

const getNoOfAdjacentMinesClass = (row:number, col: number): string => {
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
}

const markTile = (row: number, col: number): void => {
    const tile = findTile(row, col);
    const adjacentMineClass = getNoOfAdjacentMinesClass(row, col);

    tile?.classList.remove(freeTileClass);
    tile?.classList.add(selectedTileClass);
    if (adjacentMineClass) tile?.classList.add(adjacentMineClass); 
};

const markTopLeftTile = (row: number, col: number) => {
    const topLeftRow = row - 1;
    const topLeftCol = col - 1;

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

const markTileAbove = (row: number, col: number) => {
    const topRow = row - 1;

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

const markTopRightTile = (row: number, col: number) => {
    const topRightRow = row - 1;
    const topRightCol = col + 1;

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

const markRightTile = (row: number, col: number) => {
    const rightCol = col + 1;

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

const markBottomRightTile = (row: number, col: number) => {
    const bottomRightRow = row + 1;
    const bottomRightCol = col + 1;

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

const markTileBelow = (row: number, col: number) => {
    const bottomRow = row + 1;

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

const markBottomLeftTile = (row: number, col: number) => {
    const bottomLeftRow = row + 1;
    const bottomLeftCol = col - 1;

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

const markLeftTile = (row: number, col: number) => {
    const leftCol = col - 1;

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

const getRowAndColumn = (targetElement: HTMLDivElement) => {
    const [row, col] = targetElement.id.split("/");
    if (!row || !col)
        return [0, 0];

    return [parseInt(row), parseInt(col)];
};

const startTimer = (): void => {
    gameTimerId = setInterval(() => {
        timeElapsed++;
        displayedTimer!.innerText = timeElapsed.toString();
    }, 1000);
};

const stopTimer = (): void => {
    clearInterval(gameTimerId);
};

// Functions
const resetTiles = (): void => {
    for (const tile of tiles!) {
        tile!.className = `${baseTileClass} ${freeTileClass}`;
        tile!.innerText = "";
    }
};

const resetTimer = (): void => {
    stopTimer();
    timeElapsed = 0;
    displayedTimer!.innerText = timeElapsed.toString();
};

const resetScore = (): void => {
    currentNumberOfMines = 10;
    displayedScore!.innerText = currentNumberOfMines.toString();
};

const generateMines = (): void => {
    let mineRow = 0, mineCol = 0;

    while (listOfMineLocations.length !== currentNumberOfMines) {
        mineRow = Math.ceil(Math.random() * maxRow);
        mineCol = Math.ceil(Math.random() * maxCol);

        if (!hasTileAlreadyBeenSelected(mineRow, mineCol)) {
            if (!listOfMineLocations.some(([row, col]) => row === mineRow && col === mineCol)) {
                listOfMineLocations.push([mineRow, mineCol]);
            }
        }
    }
};

const markSurroundingTilesAsSelected = (row: number, col: number): void => {
    markTopLeftTile(row, col);
    markTileAbove(row, col);
    markTopRightTile(row, col);
    markRightTile(row, col);
    markBottomRightTile(row, col);
    markTileBelow(row, col);
    markBottomLeftTile(row, col);
    markLeftTile(row, col);
};

const markMinesPlaces = (): void => {
    for (const [row, col] of listOfMineLocations) {
        const tile = findTile(row!, col!);
        if (!tile!.classList.contains(tileFlagged))
            tile!.classList.add(minePlacedClass);
    }
};

const setTile = (row: number, col: number): void => {
    if (row < 1 || row > maxRow || col < 1 || col > maxRow) return;

    const tile = findTile(row, col);
    const adjacentMineClass = getNoOfAdjacentMinesClass(row, col);
    if (adjacentMineClass) tile?.classList.add(adjacentMineClass);
}

const setTheNumberOfAdjacentMines = (row: number, col: number): void => {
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
}

const gameReset = () => {
    resetTiles();
    resetScore();
    resetTimer();
    listOfMineLocations = [[1, 1]];
    startBtn!.innerText = smileyFaceImg;
    hasGameStarted = false;
}

/* Event Listeners */
startBtn!.addEventListener("click", () => {
    gameReset();
});

for (const tile of tiles!) {
    // Tile Left-Click to select a tile
    tile.addEventListener("click", (event) => {
        // As event.target what type element it is, it has been cast
        // as an HTMLDivElement because that was is contained in the
        // game board.
        const targetElement = event.target as HTMLDivElement;
        const [row, col] = getRowAndColumn(targetElement);

        // If you've selected the tile this will not be true the first
        if (targetElement.classList.contains(selectedTileClass))
            return;

        // If this is the first click then,
        if (!hasGameStarted) {
            markSurroundingTilesAsSelected(row!, col!);
            markTile(row!, col!);
            generateMines();
            setTheNumberOfAdjacentMines(row!, col!);
            startTimer();
            hasGameStarted = true;
        } else {
            // Otherwise, if the tile is flagged, ignore it
            if (targetElement.classList.contains(tileFlagged))
                return;

            //  If the tile selected contains a mine
            if (doesTileHaveAMine(row!, col!)) {
                stopTimer();
                markMinesPlaces();
                startBtn!.innerText = frownFaceImg;
                hasGameStarted = false;
            } else {
                markSurroundingTilesAsSelected(row!, col!);
                markTile(row!, col!);
            }
        }

    });

    // Tile Right-Click to toggle flag
    tile.addEventListener("contextmenu", (event) => {
        event.preventDefault();

        const targetElement = event.target as HTMLDivElement;
        const [row, col] = getRowAndColumn(targetElement);
        if (!hasGameStarted)
            return;

        // if (hasGameStarted && !targetElement.classList.contains(selectedTileClass)) {
        if (!targetElement.classList.contains(selectedTileClass)) {
            // If the tile selected is a mine, and has not been flagged, subtract 1 from
            // the current number of mines, otherwise add 1...
            if (doesTileHaveAMine(row!, col!)) {
                if (targetElement.classList.contains(tileFlagged)) {
                    currentNumberOfMines++;
                    if (currentNumberOfMines > maxNoOfMines) currentNumberOfMines = maxNoOfMines
                } else {
                    currentNumberOfMines--;
                    if (currentNumberOfMines < 0) currentNumberOfMines = 0;
                }
            }                
            displayedScore!.innerText = currentNumberOfMines.toString();
            targetElement.classList.toggle(tileFlagged);
        }
    });
}

// This will be entry point...
gameReset();