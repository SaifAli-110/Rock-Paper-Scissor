// Rock Paper Scissor.

let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const computerScorePara = document.querySelector("#comp-score");

const generateComputerChoice = (computerChoice) => {

    const option = ["rock","paper","scissor"];
    const randomIndex = Math.floor(Math.random() * 3);
    return option[randomIndex];

}

const gameDraw = () => {
    console.log("Game Was Draw.")
    msg.innerText = "Game was draw, play Again.";
    msg.style.backgroundColor = "#081b31";
}

const showWinner = (userWin,userChoice,computerChoice) => {
    if(userWin){
        console.log("you win.!")
        msg.innerText = `you win ${userChoice} beats ${computerChoice}`;
        userScore++;
        userScorePara.innerText = userScore;
        msg.style.backgroundColor = "green";
        
    }else{
        console.log("you lose.!")
        msg.innerText = `you lost ${computerChoice} beats ${userChoice}`;
        computerScore++;
        computerScorePara.innerText = computerScore;
        msg.style.backgroundColor = "red";
    }
}

const PlayGame  = (userChoice) => {
    console.log("User Choice = ",userChoice);

    // Generate computer choice.
    const computerChoice = generateComputerChoice();
    console.log("Computer choice = ",computerChoice);

    // draw game
    if(userChoice === computerChoice){
        gameDraw();
    }else{
        let userWin = true;
        if(userChoice === "rock"){
            userWin = computerChoice === "paper" ? false : true;
        }else if(userChoice === "paper"){
            userWin = computerChoice === "scissor" ? false : true;
        }else{
            userWin = computerChoice === "rock" ? false : true;
        }

        showWinner(userWin,userChoice,computerChoice);
    }
};

choices.forEach((choice) => {
    // console.log(choice);
    choice.addEventListener("click", () => {

        const userChoice = choice.getAttribute("id");
        // console.log("Choice Was Clicked.",userChoice)
        PlayGame(userChoice);
    })
});
