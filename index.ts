// Game Variables
const smileyFaceImg = "🙂";
const frownFaceImg = "☹️";
const baseTileClass = "board__tile";
const freeTileClass = "board__tile--free";
const selectedTileClass = "board__tile--selected";
const bombPlacedClass = "board__tile--bomb-placed";
let timeElapsed = 0;
let currentNumberOfMines = 10;
let hasGameStarted = false;
let maxRow = 9, maxCol = 9;
// let listOfBombLocations: [[:number, :number]];
let listOfBombLocations: number[][] = [];

// DOM Variables
const startBtn = document.querySelector<HTMLDivElement>("#startBtn");
const displayedTimer = document.querySelector<HTMLDivElement>(".display__timer");
const displayedScore = document.querySelector<HTMLDivElement>(".display__score");
const tiles = document.querySelectorAll<HTMLDivElement>(".board__tile");

// Helper functions
const doesTileHaveABomb = (row: number, col: number): boolean => {
    return listOfBombLocations.some(([bombRow, bombCol]) => bombRow === row && bombCol === col);
};

const findTile = (row: number, col: number): HTMLDivElement | null => {
    const tileId = `${row <= 9 ? ("0" + row) : row}/${col <= 9 ? ("0" + col) : col}`;
    // Attempt to use .find on NodeListOf<> but it does not exist as an instance method,
    // so need to use a forEach() instead.
    tiles.forEach(tile => {
        if (tile.id === tileId) return tile;
    })
    return null; // This is unlikely but it is necesary for completeness
}

const hasTileAlreadyBeenSelected = (row: number, col: number) => {
    return findTile(row, col)!.classList.contains(selectedTileClass);
}

const markTopLeftTile = (row: number, col: number) => {
    const topLeftRow = row - 1;
    const topLeftCol = col - 1;

    // Leave the function, out of bounds
    if (topLeftRow < 1 || topLeftCol < 1)
        return;

    // Leave the function, if a bomb is on the tile
    if (doesTileHaveABomb(topLeftRow, topLeftCol))
        return;

    // Check if the tile in that location has already been selected
    if (hasTileAlreadyBeenSelected(topLeftRow, topLeftCol))
        return;

    console.log(`Marking top left tile at ${topLeftRow}, ${topLeftCol}`);
};

const markTileAbove = (row: number, col: number) => {
    const topRow = row - 1;

    // Leave the function, out of bounds
    if (topRow < 1)
        return;

    // Leave the function if a bomb is on the tile
    if (doesTileHaveABomb(topRow, col))
        return;

    if (hasTileAlreadyBeenSelected(topRow, col))
        return;

    console.log(`Marking tile above at ${topRow}, ${col}`);
};

const markTopRightTile = (row: number, col: number) => {
    const topRightRow = row - 1;
    const topRightCol = col + 1;

    // Leave the function, out of bounds
    if (topRightRow < 1 || topRightCol > maxCol)
        return;

    // Leave the function if a bomb is on the tile
    if (doesTileHaveABomb(topRightRow, topRightCol))
        return;

    if (hasTileAlreadyBeenSelected(topRightRow, topRightCol))
        return;

    console.log(`Marking top left tile at ${topRightRow}, ${topRightCol}`);
};

const markRightTile = (row: number, col: number) => {
    const rightCol = col + 1;

    // Leave the function, out of bounds
    if (rightCol > maxCol)
        return;

    // Leave the function if there is a bomb
    if (doesTileHaveABomb(row, rightCol))
        return;

    if (hasTileAlreadyBeenSelected(row, rightCol))
        return;

    console.log(`Marking right tile at ${row}, ${rightCol}`);
};

const markBottomRightTile = (row: number, col: number) => {
    const bottomRightRow = row + 1;
    const bottomRightCol = col + 1;

    // Leave the function, out of bounds
    if (bottomRightRow > maxRow || bottomRightCol > maxCol)
        return;

    // Leave the function if there is a bomb
    if (doesTileHaveABomb(bottomRightRow, bottomRightCol))
        return;

    if (hasTileAlreadyBeenSelected(bottomRightRow, bottomRightCol))
        return;

    console.log(`Marking bottom right tile at ${bottomRightRow}, ${bottomRightCol}`);
};

const markTileBelow = (row: number, col: number) => {
    const bottomRow = row + 1;

    // Leave the function, out of bounds
    if (bottomRow > maxRow)
        return;

    // Leave the function if there is a bomb
    if (doesTileHaveABomb(bottomRow, col))
        return;

    if (hasTileAlreadyBeenSelected(bottomRow, col))
        return;

    console.log(`Marking tile below at ${bottomRow}, ${col}`);
};

const markBottomLeftTile = (row: number, col: number) => {
    const bottomLeftRow = row + 1;
    const bottomLeftCol = col - 1;

    // Leave the function, out of bounds
    if (bottomLeftRow > maxRow || bottomLeftCol < 1)
        return;

    // Leave the function, if there is a bomb
    if (doesTileHaveABomb(bottomLeftRow, bottomLeftCol))
        return;

    if (hasTileAlreadyBeenSelected(bottomLeftRow, bottomLeftCol))
        return;

    console.log(`Marking bottom left tile at ${bottomLeftRow}, ${bottomLeftCol}`);
};

const markLeftTile = (row: number, col: number) => {
    const leftCol = col - 1;

    // Leave the function, out of bounds
    if (leftCol < 1)
        return;

    // Leave the function if there is a bomb
    if (doesTileHaveABomb(row, leftCol))
        return;

    if (hasTileAlreadyBeenSelected(row, leftCol))
        return;

    console.log(`Marking left tile at ${row}, ${leftCol}`);
};

const getRowAndColumn = (targetElement: HTMLDivElement) => {
    const [row, col] = targetElement.id.split("/");
    if (!row || !col)
        return [0, 0];

    return [parseInt(row), parseInt(col)];
}

// Functions
const resetTiles = () => {
    for (const tile of tiles!) {
        tile!.className = `${baseTileClass} ${freeTileClass}`;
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

const markTilesAsSelected = (row: number, col: number) => {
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
startBtn!.addEventListener("click", () => {
    resetTiles();
    resetScore();
    resetTimer();
    startBtn!.innerText = smileyFaceImg;
    hasGameStarted = false;
});

for (const tile of tiles!) {
    // Tile Left-Click to select a tile
    tile.addEventListener("click", (event) => {
        console.log("Left click detected");
        // As event.target what type element it is, it has been cast
        // as an HTMLDivElement because that was is contained in the
        // game board.
        const targetElement = event.target as HTMLDivElement;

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
        } else {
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
    tile.addEventListener("contextmenu", (event) => {
        event.preventDefault();
        const targetElement = event.target as HTMLDivElement;
        if (hasGameStarted && !targetElement.classList.contains(selectedTileClass)) {
            // If the tile selected is a bomb, and has not been flagged, subtract 1 from
            // the current number of bombs
            // If the title selected is a bomb, and has been flagged, add 1 to the
            // current number of bombs

            targetElement.classList.toggle("board__tile--flagged");
        }
    });
}