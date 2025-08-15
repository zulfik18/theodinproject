function getComputerChoice(){
    numStatus = Math.random();
    let choice;
    //console.log(numStatus);
    if (numStatus < 0.3){
        choice = 'Rock';
    }
    else if (numStatus > 0.3 && numStatus < 0.6){
        choice = 'Paper';
    }
    else if (numStatus > 0.6){
        choice = 'Scissor';
    }
    else{
        choice = 'No choice or decision made';
    }
    //console.log(choice);
    return choice;
}

function getHumanChoice(){
    let humanInput = prompt('Choose Rock, Paper or Scissor');
    let humanChoice;
    if (humanInput.toLowerCase() === 'rock'){
        humanChoice = 'Rock';
    }
    else if (humanInput.toLowerCase()  === 'paper'){
        humanChoice = 'Paper';
    }
    else if (humanInput.toLowerCase()  === 'scissor'){
        humanChoice = 'Scissor';
    }
    else{
        humanChoice = 'No choice or decision made';
    }
    //console.log(humanChoice);
    return humanChoice;
}

let humanScore = 0, computerScore = 0;
//const choiceA = getComputerChoice();
//const choiceB = getHumanChoice();
//console.log(choiceA, choiceB);
//playRound(choiceA,choiceB);
//console.log(humanScore, computerScore);

function playRound(playerA, playerB){
    let winner;
    if ((playerA === "Paper") && (playerB === "Rock")){
        winner = playerA;
        winner = 'PC';
    }
    else if ((playerA === "Scissor") && (playerB === "Rock")){
        winner = playerB;
        winner = 'Human';
    }
    else if ((playerA === "Rock") && (playerB === "Paper")){
        winner = playerB;
        winner = 'Human';
    }
    else if ((playerA === "Scissor") && (playerB === "Paper")){
        winner = playerA;
        winner = 'PC';
    }
    else if ((playerA === "Rock") && (playerB === "Scissor")){
        winner = playerA;
        winner = 'PC';
    }
    else if ((playerA === "Paper") && (playerB === "Scissor")){
        winner = playerB;
        winner = 'Human';
    }
    else if ((playerA === "Rock") && (playerB === "Rock")){
        winner = 'Tied';
    }
    else if((playerA === "Paper") && (playerB === "Paper")){
        winner = 'Tied';
    }
    else if((playerA === "Scissor") && (playerB === "Scissor")){
        winner = 'Tied';
    }
    else{
        console.log('Not valid round');
    }
    
    //console.log(winner);

    if (winner === 'PC'){
        console.log('You lose! ' + playerA + ' beats ' + playerB);
        computerScore++;
    }
    else if (winner === 'Human'){
        console.log('You win! ' + playerB + ' beats ' + playerA);
        humanScore++;
    }
    else if (winner === 'Tied'){
        console.log('You draw! ' + playerA + ' equal ' + playerB);
        humanScore +=0;
        computerScore +=0;
    }
}

function playGame(){

    /*playRound(getComputerChoice(),getHumanChoice());
    playRound(getComputerChoice(),getHumanChoice());
    playRound(getComputerChoice(),getHumanChoice());
    playRound(getComputerChoice(),getHumanChoice());
    playRound(getComputerChoice(),getHumanChoice());*/
    
    for (i=0; i<5; i++){
        playRound(getComputerChoice(),getHumanChoice());
    }

    if (humanScore > computerScore){
            console.log('You won the Game!');
            console.log(humanScore);
            console.log(computerScore);
    }
    else if (computerScore > humanScore){
            console.log('You lose the Game!');
            console.log(humanScore);
            console.log(computerScore);
    }
}

playGame();