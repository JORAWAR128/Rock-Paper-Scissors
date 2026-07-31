let choices = document.querySelectorAll(".choice");
let yourScore = document.getElementById("you");
let botScore = document.getElementById("bot");
let msg = document.querySelector(".msg");
let resetBtn = document.getElementById("reset-btn");
let you_wins = 0;
let bot_wins = 0;
for (let choice of choices) {
    choice.addEventListener("click", () => {
        let yourChoice = choice.firstElementChild.id;
        let botChoice = botPlay();
        let winner = checkWinner(yourChoice, botChoice);
        printWinner(winner, yourChoice, botChoice);
    });
}

const botPlay = () => {
    let options = ["rock", "paper", "scissors"];
    let idx = Math.floor((Math.random() * 3));
    return options[idx];
}

const checkWinner = (you, bot) => {
    if (you === bot) {
        return "draw";
    }
    let val = "";
    if (you === "rock") {
        val = bot === "paper" ? "bot" : "you";
    }
    else if (you === "paper") {
        val = bot === "rock" ? "you" : "bot";
    }
    else {
        val = bot === "rock" ? "bot" : "you";
    }
    return val;
}

const printWinner = (winner, yourChoice, botChoice) => {
    if (winner === "bot") {
        bot_wins++;
        botScore.textContent = bot_wins;
        msg.textContent = `You Lose! Your ${yourChoice} is Beaten by ${botChoice}`;
        msg.classList.remove("green");
        msg.classList.add("red");
    }
    else if (winner === "you") {
        you_wins++;
        yourScore.textContent = you_wins;
        msg.textContent = `You win! Your ${yourChoice} beats ${botChoice}`;
        msg.classList.remove("red");
        msg.classList.add("green");
    }
    else {
        msg.textContent = `Game Draw!`;
        msg.classList.remove("red");
        msg.classList.remove("green");
    }
}

const resetGame = () => {
    you_wins = 0;
    bot_wins = 0;
    yourScore.textContent = you_wins;
    botScore.textContent = bot_wins;
    msg.textContent = `Click your choice`;
    msg.classList.remove("red");
    msg.classList.remove("green");
}

resetBtn.addEventListener("click", resetGame);