function getComputerChoice(){
    const roll = Math.random();

    if (roll < 1/3) {
        return "rock";
    } else if (roll < 2/3) {
        return "paper";
    } else {
        return "scissors";
    }
}





function getHumanChoice(){
    const choice = prompt("Enter rock, paper or scissors: ");
    return choice;
}

console.log(getHumanChoice());
console.log(getComputerChoice());