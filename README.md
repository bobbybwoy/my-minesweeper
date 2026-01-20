# Project Two: Game - Minesweeper

## Introduction

This is a simple reproduction of the old Windows game, Minesweeper. There a number of modes available in the original version from easy to expert, this project will implement the easy mode.

This is the second project for \_nology.

## HTML

- [ ] There should be a display for the score
- [ ] There should be a display for the timer
- [ ] There should be a button to start a new game
- [ ] Within the new game button, there should have a smiley face or frowning face, depending on game state

- [ ] There should be a 9-by-9 grid displaying squares
- [ ] When a square has been pressed:
    - [ ] There should be a blank square(s),
          and/or
    - [ ] A number displaying how many adjacent bombs there for each square
- [ ] Each square should have an id that contains its coordinate (row/col)

- [ ] Classes & IDs:
    - [ ] display
        - [ ] &\_\_score--red
        - [ ] &\_\_timer--red

    - [ ] btn
        - [ ] &\_\_new-game

    - [ ] game-board
        - [ ] &\_\_square
            - [ ] &--selected
            - [ ] &--free

        - [ ] &\_\_squareText
            - [ ] &--red
            - [ ] &--green
            - [ ] &--blue
            - [ ] &--navy
            - [ ] &--dark-red
            - [ ] &--dark-green
            - [ ] &--orange
            - [ ] &--black

    - [ ] #startBtn

## CSS/SCSS

- [ ] Use a grid:
    - [ ] 9 columns
    - [ ] 9 rows
- [ ] The display and game board:
    - [ ] grey background
    - [ ] dark grey border top and left
        - [ ] thin for the display
        - [ ] thick for the game board
    - [ ] white border right and bottom
- [ ] The squares free:
    - [ ] grey background
    - [ ] white border top and left thick
    - [ ] dark grey border right and bottom thick
- [ ] The squares selected:
    - [ ] borders are dark grey and thin
- [ ] number of adjacent bomb text
    - [ ] blue
    - [ ] green
    - [ ] red
    - [ ] navy
    - [ ] dark red
    - [ ] dark green
    - [ ] orange
    - [ ] black

## JS/TS

- [ ] There should be an array that contains 10 coordinate values that correspond to a location of a bomb
- [ ] There should be a variable containing the current score
- [ ] There should be a variable containing the timer

- [ ] When the new game button is clicked:
    - [ ] The score is reset to zero
    - [ ] The timer is stopped and reset to zero
    - [ ] The locations of the bombs are reset
    - [ ] The new game button should have a smiley face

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

Minesweeper Image containing the number colour palette ([link](https://www.touchtapplay.com/how-to-beat-minesweeper-tips-and-tricks/))
