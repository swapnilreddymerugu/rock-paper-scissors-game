let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const genComputerChoice=()=>{
    const options=["rock","paper","scissors"];
    const randIdx=Math.floor( Math.random()*3);
    return options[randIdx];

}
const drawGame=()=>{
    msg.innerText="It's a Draw. Play Again";
    msg.style.backgroundColor="#081b31";
};

const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        msg.innerText=`You Win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
        userScore++;
        document.querySelector("#user-score").innerText=userScore;
    } else{
        msg.innerText=`You Lost! ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor="red";
        compScore++;
        document.querySelector("#comp-score").innerText=compScore;

    }
}

const playGame=(userChoice)=>{
    //generate computer choice
    const compChoice=genComputerChoice();

    if(userChoice===compChoice){
        drawGame();
    } else{
        let userWin=true;
        if(userChoice=="rock"){
            //scissors,paper
            userWin = compChoice === "paper" ? false : true;
        }else if(userChoice ==="paper"){
            //scissors,rock
            userWin = compChoice === "scissors" ? false : true;
        } else{
            //paper,rock
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin,userChoice,compChoice);
    }

}

choices.forEach((choice) =>{
    choice.addEventListener("click",()=>{
        if(totalSeconds<=0) return;
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);

    })
})

let totalSeconds=120;
let totalGameTimer;

const startTotalGameTimer=()=>{
    totalGameTimer=setInterval(() =>{
        totalSeconds--;

        let minutes=Math.floor(totalSeconds/60);
        let seconds=totalSeconds%60;

        if(seconds<10) seconds="0"+seconds;

        document.querySelector("#total-timer").innerText=`Time Left: ${minutes}:${seconds}`;

        if(totalSeconds <=0){
            clearInterval(totalGameTimer)
            endGame();
        }
        
    },1000);
}

function endGame() {
    choices.forEach(choice =>{
        choice.style.pointerEvents="none";
    });

    let final=document.querySelector("#final-result");

    if (userScore > compScore) {
        final.innerText = "⏳ Time's Up! You Won the Game!";
        final.style.color = "green";
    } else if (compScore > userScore) {
        final.innerText = "⏳ Time's Up! Computer Won the Game!";
        final.style.color = "red";
    } else {
        final.innerText = "⏳ Time's Up! It's a Draw!";
        final.style.color = "blue";
    }

    msg.innerText = "GAME OVER!";
    msg.style.backgroundColor = "gray";
}  
startTotalGameTimer();

