# Project Two: Game - Minesweeper

## Introduction

This is a simple reproduction of the old Windows game, Minesweeper. There a number of modes available in the original version from easy to expert, this project will implement the easy mode.

This is the second project for \_nology.

## HTML

- [x] There should be a display for the score
- [x] There should be a display for the timer
- [x] There should be a button to start a new game
- [x] Within the new game button, there should have a smiley face or frowning face, depending on game state

- [x] There should be a 9-by-9 grid displaying tiles
- [x] When a tile has been pressed:
    - [x] There should be a blank tile(s),
          and/or
    - [x] A number displaying how many adjacent mines there for each tile
- [x] Each tile should have an id that contains its coordinate (row/col)

- [x] Classes & IDs:
    - [x] display
        - [x] &\_\_score--red
        - [x] &\_\_timer--red

        - [x] btn-new-game

    - [x] game-board
        - [x] &\_\_tile
            - [x] &--selected
            - [x] &--free
            - [x] &--flagged
            - [x] &--mine-found

        - [x] &\_\_tileText
            - [x] &--blue
            - [x] &--green
            - [x] &--red
            - [x] &--navy
            - [x] &--brown
            - [x] &--teal
            - [x] &--black
            - [x] &--darkgrey

    - [x] #startBtn

- [x] mobile
- [x] tablet
- [x] tablet (landscape)
- [x] laptop
- [x] monitor
- [x] large monitor

## CSS/SCSS

- [x] Use a grid:
    - [x] 9 columns
    - [x] 9 rows
- [x] The display and game board:
    - [x] grey background
    - [x] dark grey border top and left
        - [x] thin for the display
        - [x] thick for the game board
    - [x] white border right and bottom
- [x] The tiles free:
    - [x] grey background
    - [x] white border top and left thick
    - [x] dark grey border right and bottom thick
- [x] The tiles selected:
    - [x] borders are dark grey and thin
- [x] number of adjacent mine text
    - [x] blue (1)
    - [x] green (2)
    - [x] red (3)
    - [x] navy (4)
    - [x] brown (5)
    - [x] teal (6)
    - [x] black (7)
    - [x] darkgrey (8)

## JS/TS

- [x] There should be an array that contains 10 coordinate values that correspond to a location of a mine
- [x] There should be a variable containing the current score
- [x] There should be a variable containing the timer

- [x] There should be a variable contain the start button
- [x] There should be a variable containing the element for displaying the score
- [x] There should be a variable containing the element for displaying the timer
- [x] There should be a variable containing the elements that make up the tiles on the board

- [x] When the new game button is clicked:
    - [x] The timer is stopped and reset to zero
    - [x] The score is reset to zero
    - [x] The locations of the mines are reset
    - [x] The new game button should have a smiley face
    - [x] The tiles are reset to their default values

- [x] When the tile is clicked:
    - [x] If this is first tile:
        - [x] Clear the adjacent tiles
            - [x] Any tile in the corner of the board will reveal three tiles around it
            - [x] Any tile on the side of the board will reveal five tiles around it
            - [x] Any tile in the middle of the board will reveal eight tiles around it
        - [x] Generate the random locations of the mines (except those that have already been exposed)
        - [x] Each tile that has adjacent mines should display the number in that tile. For example, if the exposed tile is adjacent to two mines, the number "2" should be displayed in green on that tile
        - [x] Start the timer
    - [x] For all other tile clicked:
        - [x] If the tile contains a mine
            - [x] The game will end, all mines will be revealed and the timer will stop
            - [x] The new game button should have a frowning face
        - [x] Clear the adjacent tiles
            - [x] Any tile in the corner of the board will reveal three tiles around it
            - [x] Any tile on the side of the board will reveal five tiles around it
            - [x] Any tile in the middle of the board will reveal eight tiles around it
            - [x] However, when perform the above, the boundary will be the mine and should not be exposed
    - [x] The game will end when all of the tiles have been exposed without triggering a mine

- When the tile is right-clicked:
    - [x] The tile should be marked with a flag but it should not reveal any tiles
    - [x] Decrease the number of mines when flag is placed on the tile containing mine but it cannot below zero
    - [x] Increase the number of mines when a flag is removed but it cannot go beyond the maximum number of mines

## Nice to haves

- [x] Restrict mobile devices to Beginner level
- [x] Implement the immediate level (16x16), with 40 mines
- [ ] Implement the expert level (16x30), with 99 mines

## Resources

Press Start 2P font designed by [CodeMan38](https://fonts.google.com/?query=CodeMan38).

E1234 font designed by [GGBotNet](https://www.1001fonts.com/users/GGBotNet/).

## References

Minesweeper Rules Explained: Everything You Need to Know ([link](https://minesweeperhub.com/minesweeper-rules-explained))

Minesweeper Image containing the number colour palette ([link](https://i1.wp.com/www.crisgdwrites.com/wp-content/uploads/2016/06/minesweeper_tiles.jpg?fit=512%2C384))
