const choices = ["rock", "paper", "scissors"];
const icons = {
  rock: "✊",
  paper: "✋",
  scissors: "✌️"
};

let playerScore = 0;
let computerScore = 0;
let gameOver = false;

const playerScoreElement = document.querySelector("#player-score");
const computerScoreElement = document.querySelector("#computer-score");
const playerChoiceElement = document.querySelector("#player-choice");
const computerChoiceElement = document.querySelector("#computer-choice");
const resultElement = document.querySelector("#result");
const moveButtons = document.querySelectorAll(".move");
const resetButton = document.querySelector("#reset");

function playRound(playerChoice) {
  if (gameOver) return;

  const computerChoice = choices[Math.floor(Math.random() * choices.length)];
  playerChoiceElement.textContent = icons[playerChoice];
  computerChoiceElement.textContent = icons[computerChoice];

  if (playerChoice === computerChoice) {
    resultElement.textContent = "It's a tie!";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    playerScore += 1;
    resultElement.textContent = "You win!";
  } else {
    computerScore += 1;
    resultElement.textContent = "Computer wins!";
  }

  playerScoreElement.textContent = playerScore;
  computerScoreElement.textContent = computerScore;

  if (playerScore === 3 || computerScore === 3) {
    gameOver = true;
    resultElement.textContent =
      playerScore === 3 ? "You won the game!" : "Computer won the game!";
    moveButtons.forEach((button) => {
      button.disabled = true;
    });
  }
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  gameOver = false;
  playerScoreElement.textContent = "0";
  computerScoreElement.textContent = "0";
  playerChoiceElement.textContent = "?";
  computerChoiceElement.textContent = "?";
  resultElement.textContent = "Choose your move";
  moveButtons.forEach((button) => {
    button.disabled = false;
  });
}

moveButtons.forEach((button) => {
  button.addEventListener("click", () => playRound(button.dataset.choice));
});

resetButton.addEventListener("click", resetGame);
