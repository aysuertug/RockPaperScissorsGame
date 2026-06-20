const playerturn = document.getElementById("playerturn");
const playerContainer = document.getElementById("playerContainer");
const computerturn = document.getElementById("computerturn");
const playerScor = document.getElementById("playerScor");
const computerScor = document.getElementById("computerScor");
const resultText = document.getElementById("resultText");

const playerRock = document.getElementById("playerRock");
const playerHand = document.getElementById("playerHand");
const playerScissors = document.getElementById("playerScissors");

const computerRock = document.getElementById("computerRock");
const computerHand = document.getElementById("computerHand");
const computerScissors = document.getElementById("computerScissors");

const allGameIcon1 = document.querySelectorAll(".icon1");
const allGameIcon2 = document.querySelectorAll(".icon2");

let playerScoreNumber = 0;
let computerScoreNumber = 0;

computerChoice = "";

const choices = {
    rock: { name: "rock", win: ["scissors"] },
    paper: { name: "paper", win: ["rock"] },
    scissors: { name: "scissors", win: ["paper"] },
}


function computerRandomChoice() {
    const computerChoiceNumber = Math.random();
    // console.log(computerChoiceNumber);

    if (computerChoiceNumber < 0.4) {
        computerChoice = "rock";
    }
    else if (computerChoiceNumber < 0.65) {
        computerChoice = "paper";
    }
    else if (computerChoiceNumber < 1) {
        computerChoice = "scissors";
    }

}

function resetAll() {
    playerScoreNumber = 0;
    computerScoreNumber = 0;
    playerScor.textContent = playerScoreNumber;
    computerScor.textContent = computerScoreNumber;
    playerturn.textContent = "";
    computerturn.textContent = "";
    resultText.textContent = "";
    resetSelected();
}


function displayComputerChoice() {

    switch (computerChoice) {
        case 'rock':
            computerRock.classList.add('selected');
            computerturn.textContent = ' --- Taş ';
            break;
        case 'paper':
            computerHand.classList.add('selected');
            computerturn.textContent = ' --- Kağıt ';
            break;
        case 'scissors':
            computerScissors.classList.add('selected');
            computerturn.textContent = ' --- Makas ';
            break;

    }

}

function resetSelected() {
    allGameIcon1.forEach((icon) => {
        icon.classList.remove('selected');
        stopConfetti();
        removeConfetti();
    })
    allGameIcon2.forEach((icon) => {
        icon.classList.remove("selected");
        stopConfetti();
        removeConfetti();
    })

}

function updateScore(playerChoice) {
    // console.log(playerChoice,computerChoice);
    if (playerChoice === computerChoice) {
        resultText.textContent = "Berabere.";
    }
    else {
        const choice = choices[playerChoice];
        console.log(choice);
        console.log(choice.win.indexOf(computerChoice));
        if (choice.win.indexOf(computerChoice) === 0) {
            playerScoreNumber++;
            resultText.textContent = "Can Boz kazandı.";
            playerScor.textContent = playerScoreNumber;
            startConfetti();
        }
        else {
            computerScoreNumber++;
            resultText.textContent = "Osman kazandı.";
            computerScor.textContent = computerScoreNumber;
        }
    }
}

function checkResult(playerChoice) {
    resetSelected();
    computerRandomChoice();
    displayComputerChoice();
    updateScore(playerChoice);
}

function select(playerChoice) {
    checkResult(playerChoice);

    switch (playerChoice) {
        case 'rock':
            playerRock.classList.add('selected');
            playerturn.textContent = ' --- Taş ';
            break;
        case 'paper':
            playerHand.classList.add('selected');
            playerturn.textContent = ' --- Kağıt ';
            break;
        case 'scissors':
            playerScissors.classList.add('selected');
            playerturn.textContent = ' --- Makas ';
            break;

    }

}







