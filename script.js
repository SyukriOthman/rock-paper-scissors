function getComputerChoice() {
  const roll = Math.random();

  if (roll < 1 / 3) {
    return "rock";
  } else if (roll < 2 / 3) {
    return "paper";
  } else {
    return "scissors";
  }
}

function getHumanChoice() {
  const choice = prompt("Enter rock, paper, or scissors:");
  return choice ? choice.trim() : "";
}

let humanScore = 0;
let computerScore = 0;

function capitalize(word) {
  if (!word) return "";
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function playRound(humanChoice, computerChoice) {
  const human = humanChoice.toLowerCase();
  const computer = computerChoice.toLowerCase();

  if (human === computer) {
    console.log(`Tie! Both chose ${human}.`);
    return;
  }

  const humanWins =
    (human === "rock" && computer === "scissors") ||
    (human === "paper" && computer === "rock") ||
    (human === "scissors" && computer === "paper");

  if (humanWins) {
    humanScore += 1;
    console.log(`You win! ${capitalize(human)} beats ${capitalize(computer)}.`);
  } else {
    computerScore += 1;
    console.log(`You lose! ${capitalize(computer)} beats ${capitalize(human)}.`);
  }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();
playRound(humanSelection, computerSelection);
console.log(`Score — You: ${humanScore}, Computer: ${computerScore}`);