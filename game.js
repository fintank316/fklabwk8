// This function runs when the player clicks the "Play" button
function playGame() {

  // Ask the player to type "rock", "paper", or "scissors"
  let userChoice = prompt("Choose rock, paper, or scissors:").toLowerCase();

  // Make a list of the three possible moves
  let choices = ["rock", "paper", "scissors"];

  // Pick one move randomly for the computer
  let computerChoice = choices[Math.floor(Math.random() * 3)];

  // Show the computer's move to the player
  alert("Computer chose: " + computerChoice);

  // Check if both the player and computer chose the same thing
  if (userChoice === computerChoice) {
    // If they match, it's a tie
    alert("It's a tie!");
  }

  // If the player chose rock
  else if (userChoice === "rock") {
    // Rock beats scissors
    if (computerChoice === "scissors") {
      alert("You win! Rock beats scissors.");
    }
    // Paper beats rock
    else {
      alert("You lose! Paper beats rock.");
    }
  }

  // If the player chose paper
  else if (userChoice === "paper") {
    // Paper beats rock
    if (computerChoice === "rock") {
      alert("You win! Paper beats rock.");
    }
    // Scissors beats paper
    else {
      alert("You lose! Scissors beats paper.");
    }
  }

  // If the player chose scissors
  else if (userChoice === "scissors") {
    // Scissors beats paper
    if (computerChoice === "paper") {
      alert("You win! Scissors beats paper.");
    }
    // Rock beats scissors
    else {
      alert("You lose! Rock beats scissors.");
    }
  }

  // If the player typed something that isn't rock, paper, or scissors
  else {
    alert("Invalid choice. Please choose rock, paper, or scissors.");
  }
}