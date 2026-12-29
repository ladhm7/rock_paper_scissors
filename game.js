function randomChoice() {
    let shoot = Math.floor(Math.random() * 3);
    switch (shoot) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
    }
}

let player_points = 0;
let rounds_played = 0;

function winOrLose(player_choice, computer_choice) {
    if (player_choice === "rock" && computer_choice === "paper") {
        player_points--;
        return "You lost this round, Paper beats Rock.";
    }
    else if (player_choice === "rock" && computer_choice === "scissors") {
        player_points++;
        return "You won this round! Rock beats Scissors!";
    }
    else if (player_choice === "paper" && computer_choice === "rock") {
        player_points++;
        return "You won this round! Paper beats Rock!";
    }
    else if (player_choice === "paper" && computer_choice === "scissors") {
        player_points--;
        return "You lost this round, Scissors beats Paper."
    }
    else if (player_choice === "scissors" && computer_choice === "rock") {
        player_points--;
        return "You lost this round, Rock beats Scissors."
    }
    else if (player_choice === "scissors" && computer_choice === "paper") {
        player_points++;
        return "You won this round! Scissors beats Paper!"
    }
    else return "It's a Tie!";
}

function callBack(event) {
    if(rounds_played == 5) return;
    
    let player_choice = event.target.textContent.toLowerCase();
    let computer_choice = randomChoice();
    let roundResult = document.createElement("div");
    
    roundResult.textContent = winOrLose(player_choice, computer_choice);
    resultDiv.appendChild(roundResult);
    
    if(player_points > 0) {
        tallyDiv.textContent = `You are currently ahead by ${player_points} points`;
    }
    else if(player_points < 0) {
        tallyDiv.textContent = `You are currently behind by ${-player_points} points`;
    }
    else {
        tallyDiv.textContent = `The score is tied`;
    }

    ++rounds_played;
    if(rounds_played === 5) {
        if(player_points > 0) {
            tallyDiv.textContent = "You Won! Congratulations!";
        }
        else if (player_points < 0) {
            tallyDiv.textContent = "You Lost! Want to try again?";
        }
        else {
            tallyDiv.textContent = "It's a Draw!";
        }

        let resetButton = document.createElement("button");
        resetButton.textContent = "RESET";
        bodyNode.append(resetButton);
        resetButton.addEventListener('click', (e) => {
            player_points = 0;
            rounds_played = 0;
            let roundResultList = bodyNode.querySelectorAll("#result div");
            // removing parent element doesn't remove the child elements
            roundResultList.forEach(item => item.remove());
            tallyDiv.textContent = "";
            // using this keyword was removing one of the three choice buttons that I last clicked before resetButton
            e.currentTarget.remove();
        })
    }
}

let bodyNode = document.querySelector("body");
let rockButton = document.querySelector("#rock");
let paperButton = document.querySelector("#paper");
let scissorsButton = document.querySelector("#scissors")
let tallyDiv = document.querySelector("#tally")
let resultDiv = document.querySelector("#result");

rockButton.addEventListener('click', callBack);
paperButton.addEventListener('click', callBack);
scissorsButton.addEventListener('click', callBack);