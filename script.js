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

function capitalize(word) {
  if (!word) return "";
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    const human = humanChoice.toLowerCase();
    const computer = computerChoice.toLowerCase();

    if (!human) {
      console.log(`Skipped round (empty/cancelled input). Score — You: ${humanScore}, Computer: ${computerScore}`);
      return;
    }

    if (human === computer) {
      console.log(`Tie! Both chose ${human}. Score — You: ${humanScore}, Computer: ${computerScore}`);
      return;
    }

    const humanWins =
      (human === "rock" && computer === "scissors") ||
      (human === "paper" && computer === "rock") ||
      (human === "scissors" && computer === "paper");

    if (humanWins) {
      humanScore += 1;
      console.log(
        `You win! ${capitalize(human)} beats ${capitalize(computer)}. Score — You: ${humanScore}, Computer: ${computerScore}`
      );
    } else {
      computerScore += 1;
      console.log(
        `You lose! ${capitalize(computer)} beats ${capitalize(human)}. Score — You: ${humanScore}, Computer: ${computerScore}`
      );
    }
  }
  
  for (let round = 1; round <= 5; round++) {
    console.log(`=== Round ${round} ===`);
    playRound(getHumanChoice(), getComputerChoice());}
    


  console.log("=== Final Result ===");
  if (humanScore > computerScore) {
    console.log(`You win the game! (${humanScore} - ${computerScore})`);
  } else if (computerScore > humanScore) {
    console.log(`Computer wins the game! (${computerScore} - ${humanScore})`);
  } else {
    console.log(`It's a tie game! (${humanScore} - ${computerScore})`);
  }
}

playGame();