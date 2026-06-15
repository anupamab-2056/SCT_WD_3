const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");
const winnerMessage = document.getElementById("winnerMessage");

let currentPlayer = "X";
let gameActive = true;

let board = ["", "", "", "", "", "", "", "", ""];

const winningCombinations = [

    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];

cells.forEach(cell => {

    cell.addEventListener("click", handleCellClick);

});

restartBtn.addEventListener("click", restartGame);

function handleCellClick(){

    const index = this.dataset.index;

    if(board[index] !== "" || !gameActive){

        return;
    }

    board[index] = currentPlayer;

    this.textContent = currentPlayer;

    this.classList.add(currentPlayer.toLowerCase());

    checkWinner();
}

function checkWinner(){

    let won = false;

    for(let combination of winningCombinations){

        const [a,b,c] = combination;

        if(
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ){

            won = true;
            break;
        }
    }

    if(won){

        winnerMessage.style.display = "block";

        winnerMessage.textContent =
        `🎉 Player ${currentPlayer} Wins!`;

        statusText.textContent = "";

        gameActive = false;

        return;
    }

    if(!board.includes("")){

        winnerMessage.style.display = "block";

        winnerMessage.textContent =
        "🤝 It's a Draw!";

        statusText.textContent = "";

        gameActive = false;

        return;
    }

    currentPlayer =
    currentPlayer === "X" ? "O" : "X";

    statusText.textContent =
    `Player ${currentPlayer}'s Turn`;
}

function restartGame(){

    board = ["","","","","","","","",""];

    currentPlayer = "X";

    gameActive = true;

    statusText.textContent =
    "Player X's Turn";

    winnerMessage.style.display = "none";

    winnerMessage.textContent = "";

    cells.forEach(cell => {

        cell.textContent = "";

        cell.classList.remove("x");
        cell.classList.remove("o");
    });
}