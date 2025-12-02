const rock = document.getElementById("rock");
const paper = document.getElementById("paper");
const scissor = document.getElementById("scissor");
const resultPara = document.getElementById("result");
const resultStatement = document.getElementById("winnig-statement");
const resetbutton = document.getElementById("reset-button");
let compChoice = "";

// fuction to generate computer choice

function computerChoice(){
    const random = Math.random();
    if(random>=0 && random <= 1/3){
        compChoice = "rock";
    }
    else if(random>1/3 && random <= 2/3){
        compChoice = "paper";
    }else{
        compChoice = "scissor";
    }
    return compChoice ;
};
const score = {
    win : 0,
    loose : 0,
    tie : 0 ,
}
resultPara.innerText = `Win : ${score.win} Loose : ${score.loose} , Tie : ${score.tie}`;
let result = "";
// function to play the game
function userPLay(userChoice){
    if(userChoice === "rock"){
    const computerMove = computerChoice();
    if(computerMove === "scissor"){
        result = "You win";
        score.win += 1 ;
    }
    else if(userChoice === computerMove){
        result = "its a tie";
        score.tie += 1 ;
    }    else{
        result = "You loose";
        score.loose += 1 ;
    }
    resultStatement.innerText = `You choose ${userChoice} and computer choose ${computerMove} hence ${result}` ; 
    resultPara.innerText = `Win : ${score.win} Loose : ${score.loose} , Tie : ${score.tie}`;
    }
    else if(userChoice === "paper"){
        const computerMove = computerChoice();
        if(computerMove === "scissor"){
            result = "You loose";
            score.loose += 1 ;
        }
        else if(userChoice === computerMove){
            result = "its a tie";
            score.tie += 1 ;
        }
        else{
            result = "You win";
            score.win += 1 ;
        }
    resultStatement.innerText = `You choose ${userChoice} and computer choose ${computerMove} hence ${result}` ; 
    resultPara.innerText = `Win : ${score.win} Loose : ${score.loose} , Tie : ${score.tie}`;
    }
    else{
    const computerMove = computerChoice();
    if(computerMove === "paper"){
        result = "You win";
        score.win += 1 ;
    }
    else if(userChoice === computerMove){
        result = "its a tie";
        score.tie += 1 ;
    }
    else{
        result = "You loose";
        score.loose += 1 ;
    }
    resultStatement.innerText = `You choose ${userChoice} and computer choose ${computerMove} hence ${result}` ; 
    resultPara.innerText = `Win : ${score.win} Loose : ${score.loose} , Tie : ${score.tie}`;
    }
}

// event listeners for user choice

rock.addEventListener("click", () => userPLay("rock"));
paper.addEventListener("click", () => userPLay("paper"));
scissor.addEventListener("click", () => userPLay("scissor"));

// reset button functionality
resetbutton.addEventListener("click",()=>{
    score.win = 0 ;
    score.loose = 0 ;
    score.tie = 0;
resultStatement.innerText = "";
resultPara.innerText = `Win : ${score.win} Loose : ${score.loose} , Tie : ${score.tie}`;
});







