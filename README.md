# Project Two: Game - Minesweeper

## Introduction

This is a simple reproduction of the old Windows game, Minesweeper. There a number of modes available in the original version from easy to expert, this project will implement the easy mode.

This is the second project for \_nology.

## HTML

- [x] There should be a display for the score
- [x] There should be a display for the timer
- [x] There should be a button to start a new game
- [x] Within the new game button, there should have a smiley face or frowning face, depending on game state

- [ ] There should be a 9-by-9 grid displaying squares
- [ ] When a square has been pressed:
    - [ ] There should be a blank square(s),
          and/or
    - [ ] A number displaying how many adjacent bombs there for each square
- [ ] Each square should have an id that contains its coordinate (row/col)

- [x] Classes & IDs:
    - [x] display
        - [x] &\_\_score--red
        - [x] &\_\_timer--red

        - [x] btn-new-game

    - [x] game-board
        - [x] &\_\_square
            - [x] &--selected
            - [x] &--free
            - [x] &--flagged
            - [x] &--bomb-found

        - [x] &\_\_squareText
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
- [ ] The squares free:
    - [x] grey background
    - [x] white border top and left thick
    - [x] dark grey border right and bottom thick
- [x] The squares selected:
    - [x] borders are dark grey and thin
- [x] number of adjacent bomb text
    - [x] blue (1)
    - [x] green (2)
    - [x] red (3)
    - [x] navy (4)
    - [x] brown (5)
    - [x] teal (6)
    - [x] black (7)
    - [x] darkgrey (8)

## JS/TS

- [ ] There should be an array that contains 10 coordinate values that correspond to a location of a bomb
- [x] There should be a variable containing the current score
- [x] There should be a variable containing the timer

- [x] There should be a variable contain the start button
- [x] There should be a variable containing the element for displaying the score
- [x] There should be a variable containing the element for displaying the timer
- [x] There should be a variable containing the elements that make up the squares on the board

- [ ] When the new game button is clicked:
    - [ ] The timer is stopped and reset to zero
    - [x] The score is reset to zero
    - [ ] The locations of the bombs are reset
    - [x] The new game button should have a smiley face
    - [x] The squares are reset to their default values

- [ ] When the square is clicked:
    - [ ] If this is first square:
        - [ ] Clear the adjacent squares
            - [ ] Any square in the corner of the board will reveal three squares around it
            - [ ] Any square on the side of the board will reveal five squares around it
            - [ ] Any square in the middle of the board will reveal eight squares around it
        - [ ] Generate the random locations of the bombs (except those that have already been exposed)
        - [ ] Each square that has adjacent bombs should display the number in that square. For example, if the exposed square is adjacent to two bombs, the number "2" should be displayed in blue in that square
        - [ ] Start the timer
    - [ ] For all other square clicked:
        - [ ] If the square contains a bomb
            - [ ] The game will end, all bombs will be revealed and the timer will stop
            - [ ] The new game button should have a frowning face
        - [ ] Clear the adjacent squares
            - [ ] Any square in the corner of the board will reveal three squares around it
            - [ ] Any square on the side of the board will reveal five squares around it
            - [ ] Any square in the middle of the board will reveal eight squares around it
            - [ ] However, when perform the above, the boundary will be the bomb and should not be exposed

- When the square is right-clicked:
    - [ ] The square should be marked with a square but it should not reveal any squares

## Resources

Press Start 2P font designed by [CodeMan38](https://fonts.google.com/?query=CodeMan38).

E1234 font designed by [GGBotNet](https://www.1001fonts.com/users/GGBotNet/).

## References

Minesweeper Rules Explained: Everything You Need to Know ([link](https://minesweeperhub.com/minesweeper-rules-explained))

Minesweeper Image containing the number colour palette ([link](https://i1.wp.com/www.crisgdwrites.com/wp-content/uploads/2016/06/minesweeper_tiles.jpg?fit=512%2C384))
