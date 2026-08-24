let userScore = 0;
let compScore=0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg"); 
let uscore = document.querySelector("#user-score");
let cscore = document.querySelector("#comp-score");

const showWinner = (userWin , userChoice , compChoice) =>{
    if (userWin) {
        userScore++
        uscore.innerText = userScore;
        msg.innerText = `You Win. Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";

    }else {
        compScore++
        cscore.innerText = compScore;
        msg.innerText = `You lose. ${compChoice} beats Your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}
const drawGame = () => {
    msg.innerText = "Game Draw."
    msg.style.backgroundColor = "#081b31";
}
const genCompChoice = () => {
    let options = ["rock", "paper", "scissor"]
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx];
}
const playGame = (userChoice) =>{
    console.log ("user choice =" , userChoice)
    // comp choices
    const compChoice = genCompChoice()
    console.log ("comp choice =" , compChoice)
    if (userChoice === compChoice) {
        //draw
        drawGame()
    } else {
        let userWin = true;
        if (userChoice === "rock"){
            userWin = compChoice === "paper" ? false : true ;
        } else if ( userChoice === "paper"){
            userWin = compChoice === "rock" ? true : false ; 
        } else {
            userWin = compChoice ==="rock"? false : true;
        }
        showWinner (userWin , userChoice , compChoice);
    }
}
choices.forEach ((choice) => {
    choice.addEventListener("click", ()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice)
    })
})