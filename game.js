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

function playGame() {
    let player_points = 0;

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


    function playRound() {
        let computer_choice = randomChoice();
        let player_choice = prompt("Make your choice, the computer has chosen:");
        player_choice = player_choice.toLowerCase();
        console.log(winOrLose(player_choice, computer_choice));
    }

    for (let i = 0; i < 5; i++) {
        playRound();
    }
    if (player_points > 0) {
        console.log("You Won! Congratulations!")
    }
    else if (player_points < 0) {
        console.log("You Lost! Want to try again?")
    }
    else console.log("It's a Draw!");
}

playGame();