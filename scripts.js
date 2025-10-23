let nextPlayer = 'X'; // takes a value of either 'X' or 'O' according to the game turns

// initialize the game by setting the value inside next-lbl to nextPlayer
document.getElementById('next-lbl').innerText = nextPlayer;

// create the buttons and attach event listeners
createGameBoard();

function createGameBoard() {
    for (let i = 1; i <= 9; i++) {
        const cell = document.getElementById(`c${i}`);
        const btn = document.createElement('button');
        btn.innerText = '[ ]';
        btn.addEventListener('click', (event) => takeCell(event));
        cell.appendChild(btn);
    }
}

function takeCell(event) {
    const btn = event.target;

    // replace the space with the current player's symbol
    btn.innerText = `[${nextPlayer}]`;
    btn.disabled = true;

    // switch player
    nextPlayer = nextPlayer === 'X' ? 'O' : 'X';
    document.getElementById('next-lbl').innerText = nextPlayer;

    // check if game is over
    if (isGameOver()) {
        document.getElementById('game-over-lbl').innerHTML = '<h1>Game Over</h1>';
    }
}

function isGameOver() {
    const btns = document.querySelectorAll('button');
    for (let btn of btns) {
        if (!btn.disabled) {
            return false;
        }
    }
    return true;
}
