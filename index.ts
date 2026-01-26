// Game Variables
const smileyFaceImg = "🙂";
const frownFaceImg = "☹️";
const baseTileClass = "board__tile";
const freeTileClass = "board__tile--free";
const selectedTileClass = "board__tile--selected";
const minePlacedClass = "board__tile--mine-placed";
const tileFlagged = "board__tile--flagged";
const beginnerClass = "game__board--beginner";
const intermediateClass = "game__board--intermediate";
const expertClass = "game__board--expert";
let timeElapsed = 0;
let gameTimerId: number = 0;
let maxNoOfMines = 10;
let currentNumberOfMines = maxNoOfMines;
let actualMinesFlagged = 0;
let tilesCleared = 0;
let hasGameStarted = false;
let maxRow = 0, maxCol = 0;
let listOfMineLocations: number[][] = [];
let maxNoOfTiles = maxRow * maxCol;
let gameLevel = 1;
let tiles: NodeListOf<HTMLDivElement>;

// DOM Variables
const startBtn = document.querySelector<HTMLDivElement>("#startBtn");
const displayedTimer = document.querySelector<HTMLDivElement>(".display__timer");
const displayedScore = document.querySelector<HTMLDivElement>(".display__score");
const gameBoard = document.querySelector<HTMLDivElement>(".game__board");
const levelSelect = document.querySelector<HTMLSelectElement>("#level-select");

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

const countAdjacentMines = (row: number, col: number): number => {
    let numberOfMines = 0;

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

const getNoOfAdjacentMinesClass = (row: number, col: number): string => {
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
    if (row < 1 || row > maxRow || col < 1 || col > maxCol)
        return;

    // Leave the function, if a Mine is on the tile
    if (doesTileHaveAMine(row, col))
        return;

    // Check if the tile in that location has already been selected
    if (hasTileAlreadyBeenSelected(row, col))
        return;

    const tile = findTile(row, col);
    const adjacentMineClass = getNoOfAdjacentMinesClass(row, col);

    tile?.classList.remove(freeTileClass);
    tile?.classList.add(selectedTileClass);
    if (adjacentMineClass) tile?.classList.add(adjacentMineClass);
    tilesCleared++;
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

const clickEvent = (event: PointerEvent) => {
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
            removeEventListenerFromTiles();
        } else {
            markSurroundingTilesAsSelected(row!, col!);
            markTile(row!, col!);
        }
    }
    if (tilesCleared === (maxNoOfTiles - currentNumberOfMines - actualMinesFlagged)) {
        stopTimer();
        removeEventListenerFromTiles();
    }
};

const rightClickEvent = (event: PointerEvent) => {
    event.preventDefault();

    const targetElement = event.target as HTMLDivElement;
    const [row, col] = getRowAndColumn(targetElement);
    if (!hasGameStarted)
        return;

    if (!targetElement.classList.contains(selectedTileClass)) {
        // If the tile selected is a mine, and has not been flagged, subtract 1 from
        // the current number of mines, otherwise add 1...
        if (doesTileHaveAMine(row!, col!)) {
            if (targetElement.classList.contains(tileFlagged)) {
                currentNumberOfMines++;
                if (currentNumberOfMines > maxNoOfMines) currentNumberOfMines = maxNoOfMines
                actualMinesFlagged--;
                if (actualMinesFlagged < 0) actualMinesFlagged = 0;
            } else {
                currentNumberOfMines--;
                if (currentNumberOfMines < 0) currentNumberOfMines = 0;
                actualMinesFlagged++;
                if (actualMinesFlagged > maxNoOfMines) actualMinesFlagged = maxNoOfMines;
            }
        }
        displayedScore!.innerText = currentNumberOfMines.toString();
        targetElement.classList.toggle(tileFlagged);
    }
};

// Functions
const resetTiles = (): void => {
    gameBoard!.innerHTML = "";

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

    for (let i = 0; i < maxRow; i++) {
        for (let j = 0; j < maxCol; j++) {
            const tile = document.createElement("div");
            tile.id = `${(i + 1) <= 9 ? ("0" + (i + 1)) : (i + 1)}/${(j + 1) <= 9 ? ("0" + (j + 1)) : (j + 1)}`;
            tile.className = `${baseTileClass} ${freeTileClass}`;

            tile.addEventListener("click", clickEvent);
            tile.addEventListener("contextmenu", rightClickEvent);

            gameBoard!.appendChild(tile);
        }
    }

    tiles = document.querySelectorAll<HTMLDivElement>(".board__tile");
};

const resetTimer = (): void => {
    stopTimer();
    timeElapsed = 0;
    displayedTimer!.innerText = timeElapsed.toString();
};

const resetScore = (): void => {
    currentNumberOfMines = maxNoOfMines;
    tilesCleared = 0;
    displayedScore!.innerText = currentNumberOfMines.toString();
};

const generateMines = (): void => {
    let mineRow = 0, mineCol = 0;

    while (listOfMineLocations.length !== maxNoOfMines) {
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

const removeEventListenerFromTiles = () => {
    for (const tile of tiles!) {
        tile.removeEventListener("click", clickEvent);
        tile.removeEventListener("contextmenu", rightClickEvent);
    }
};


const gameReset = () => {
    resetTiles();
    resetScore();
    resetTimer();
    startBtn!.innerText = smileyFaceImg;
    listOfMineLocations = [];
    hasGameStarted = false;
}

/* Event Listeners */
startBtn!.addEventListener("click", () => {
    gameReset();
});

levelSelect!.addEventListener("change", () => {
    gameLevel = levelSelect!.selectedIndex + 1;

    gameBoard!.className = "";
    gameBoard!.classList.add("game__board");
    gameBoard!.classList.add("board");
    gameBoard!.classList.add("press-start-2p-regular");

    switch (gameLevel) {
        case 1:
            gameBoard!.classList.add(beginnerClass);
            break;
        case 2:
            gameBoard!.classList.add(intermediateClass);
            break;
        case 3:
            gameBoard!.classList.add(expertClass);
            break;
        default:
            gameBoard!.classList.add(beginnerClass);
    }
    gameReset();
})

/* Main entrypoint */
gameReset();
