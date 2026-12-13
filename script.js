
let humanScore = 0;
let computerScore = 0;
const choices = ['rock', 'paper', 'scissors'];
const maxRounds = 5;


function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function getHumanChoice() {
    let choice = prompt("Enter your choice (rock, paper, or scissors):");
    if (!validateUserInput(choice)) {
        alert("Invalid choice. Please enter rock, paper, or scissors.");
        return;
    } else {
        return choice;
    }
}

function validateUserInput(input) {
    return choices.includes(input.toLowerCase());
}
   
function playGame() {

    let rounds = 0;
    let humanchoice;
    let computerchoice;

    while (maxRounds > rounds) {
        humanchoice = getHumanChoice();
        computerchoice = getComputerChoice();

        if (humanchoice === undefined) {
            continue;
        } else {
            rounds++;
        }

        if (humanchoice === computerchoice) {
            console.log(`Round ${rounds}: It's a tie! Both chose ${humanchoice}.`);
        } else if ((humanchoice === 'rock' && computerchoice === 'scissors') ||
                   (humanchoice === 'paper' && computerchoice === 'rock') ||
                   (humanchoice === 'scissors' && computerchoice === 'paper')) {
            humanScore++;
            console.log(`Round ${rounds}: You win this round! ${humanchoice} beats ${computerchoice}.`);
        } else {
            computerScore++;
            console.log(`Round ${rounds}: Computer wins this round! ${computerchoice} beats ${humanchoice}.`);
        }
    } 

    console.log(`Game Over! Final Score - You: ${humanScore}, Computer: ${computerScore}`);
}

playGame();