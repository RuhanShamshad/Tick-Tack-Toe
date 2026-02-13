const cells = document.querySelectorAll('.cell');
const message = document.getElementById('message');

let board = ["", "", "", "", "", "", "", "", ""];
let gameOver = false;

const human = "X";
const ai = "O";

const winConditions = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

// Check winner
function checkWinner(boardState) {
  for (let condition of winConditions) {
    const [a,b,c] = condition;
    if (boardState[a] && 
        boardState[a] === boardState[b] && 
        boardState[a] === boardState[c]) {
      return boardState[a];
    }
  }
  return boardState.includes("") ? null : "Tie";
}

// MINIMAX ALGORITHM
function minimax(newBoard, player) {
  const winner = checkWinner(newBoard);

  if (winner === human) return {score: -10};
  if (winner === ai) return {score: 10};
  if (winner === "Tie") return {score: 0};

  let moves = [];

  for (let i = 0; i < 9; i++) {
    if (newBoard[i] === "") {
      let move = {};
      move.index = i;
      newBoard[i] = player;

      if (player === ai) {
        let result = minimax(newBoard, human);
        move.score = result.score;
      } else {
        let result = minimax(newBoard, ai);
        move.score = result.score;
      }

      newBoard[i] = "";
      moves.push(move);
    }
  }

  let bestMove;

  if (player === ai) {
    let bestScore = -Infinity;
    for (let i = 0; i < moves.length; i++) {
      if (moves[i].score > bestScore) {
        bestScore = moves[i].score;
        bestMove = i;
      }
    }
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < moves.length; i++) {
      if (moves[i].score < bestScore) {
        bestScore = moves[i].score;
        bestMove = i;
      }
    }
  }

  return moves[bestMove];
}

// AI Move
function aiMove() {
  let bestMove = minimax(board, ai).index;
  board[bestMove] = ai;
  cells[bestMove].textContent = ai;
}

// Highlight winning line
function highlightWin(player) {
  for (let condition of winConditions) {
    const [a,b,c] = condition;
    if (board[a] === player &&
        board[b] === player &&
        board[c] === player) {
      cells[a].style.background = "#90ee90";
      cells[b].style.background = "#90ee90";
      cells[c].style.background = "#90ee90";
    }
  }
}

// Handle click
function handleClick(e) {
  const index = e.target.dataset.index;

  if (board[index] !== "" || gameOver) return;

  board[index] = human;
  e.target.textContent = human;

  let winner = checkWinner(board);
  if (winner) {
    endGame(winner);
    return;
  }

  aiMove();

  winner = checkWinner(board);
  if (winner) {
    endGame(winner);
    return;
  }
}

function endGame(winner) {
  gameOver = true;

  if (winner !== "Tie") {
    highlightWin(winner);
    message.textContent = winner === human 
      ? "You Won! 😲" 
      : "Bot Wins! 🤖🔥";
  } else {
    message.textContent = "It's a Tie!";
  }

  setTimeout(resetGame, 2000);
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  gameOver = false;

  cells.forEach(cell => {
    cell.textContent = "";
    cell.style.background = "white";
  });

  message.textContent = "Your Turn (X)";
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
message.textContent = "Your Turn (X)";
