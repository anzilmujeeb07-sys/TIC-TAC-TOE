// ===== GAME STATE VARIABLES =====

// The board is an array of 9 items. Each item is "X", "O", or "" (empty).
// Index layout:
//   0 | 1 | 2
//   ---------
//   3 | 4 | 5
//   ---------
//   6 | 7 | 8
let board = ["", "", "", "", "", "", "", "", ""];

// Whose turn it is right now
let currentPlayer = "X";

// Becomes true when the game ends (win or draw) so no more moves are allowed
let gameOver = false;

// All the winning combinations (rows, columns, diagonals) as lists of indexes
const winningCombinations = [
    [0, 1, 2], // top row
    [3, 4, 5], // middle row
    [6, 7, 8], // bottom row
    [0, 3, 6], // left column
    [1, 4, 7], // middle column
    [2, 5, 8], // right column
    [0, 4, 8], // diagonal from top-left
    [2, 4, 6]  // diagonal from top-right
];

// ===== GET REFERENCES TO HTML ELEMENTS =====
const cells = document.querySelectorAll(".cell");       // All 9 cell divs
const statusText = document.getElementById("status");   // The status message
const restartButton = document.getElementById("restart-btn");

// ===== FUNCTION: Handle a player's move =====
// This runs when a cell is clicked. "index" is the cell number (0 to 8).
function handleMove(index) {
    // Rule 1: Do nothing if the game is already over
    if (gameOver) {
        return;
    }

    // Rule 2: Do nothing if the cell is already taken
    if (board[index] !== "") {
        return;
    }

    // Save the move in our board array
    board[index] = currentPlayer;

    // Show the X or O on the screen
    const cell = cells[index];
    cell.textContent = currentPlayer;
    cell.classList.add("taken");               // Mark cell as taken
    cell.classList.add(currentPlayer.toLowerCase()); // Adds "x" or "o" class for color

    // Check if this move won the game
    if (checkWinner()) {
        return; // checkWinner already updated the message, so we stop here
    }

    // Check if the board is full (draw)
    if (checkDraw()) {
        return;
    }

    // No winner and no draw, so switch to the other player
    switchPlayer();
}

// ===== FUNCTION: Check for a winner =====
// Returns true if someone has won, false otherwise.
function checkWinner() {
    // Loop through each winning combination
    for (let i = 0; i < winningCombinations.length; i++) {
        const [a, b, c] = winningCombinations[i]; // Get the 3 index numbers

        // All three cells must have the same non-empty symbol
        if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
            gameOver = true;

            // Highlight the three winning cells
            cells[a].classList.add("winner");
            cells[b].classList.add("winner");
            cells[c].classList.add("winner");

            // Show the winning message
            statusText.textContent = "🎉 Player " + board[a] + " wins!";
            return true;
        }
    }

    return false; // No winner found
}

// ===== FUNCTION: Check for a draw =====
// A draw happens when every cell is filled and nobody has won.
function checkDraw() {
    // Loop through the board and check if any cell is still empty
    for (let i = 0; i < board.length; i++) {
        if (board[i] === "") {
            return false; // Found an empty cell, so it is not a draw
        }
    }

    // All cells are filled, and there was no winner (checkWinner ran first)
    gameOver = true;
    statusText.textContent = "🤝 It's a draw!";
    return true;
}

// ===== FUNCTION: Switch between players =====
function switchPlayer() {
    // If current player is X, change to O. Otherwise change to X.
    if (currentPlayer === "X") {
        currentPlayer = "O";
    } else {
        currentPlayer = "X";
    }

    // Update the status text to show whose turn it is
    statusText.textContent = "Player " + currentPlayer + "'s turn";
}

// ===== FUNCTION: Restart the game =====
function restartGame() {
    // Reset the board array so every cell is empty
    for (let i = 0; i < board.length; i++) {
        board[i] = "";
    }

    // Reset the game state variables
    currentPlayer = "X";
    gameOver = false;

    // Clear every cell on the screen
    for (let i = 0; i < cells.length; i++) {
        cells[i].textContent = "";
        cells[i].classList.remove("taken", "x", "o", "winner");
    }

    // Reset the status message
    statusText.textContent = "Player X's turn";
}

// ===== EVENT LISTENERS =====

// Add a click listener to each cell
for (let i = 0; i < cells.length; i++) {
    cells[i].addEventListener("click", function () {
        // "i" is the cell's position (0 to 8). We pass it to handleMove.
        handleMove(i);
    });
}

// When the Restart button is clicked, reset the game
restartButton.addEventListener("click", restartGame);
