let armanscore = 0;
let hossanscore = 0;

const usc = document.querySelectorAll(".arman");
const msg = document.querySelector("#msg"); 
const uscore = document.querySelector("#user-score");
const cscore = document.querySelector("#computer-score");


const draw = () => {
    console.log("its a draw");
    msg.innerText = "game is draw";
    msg.style.backgroundColor = "red";
}

const showWinner = (win, userchoice, cmc) => {
    if (win) {
        uscore.innerText = armanscore;
        armanscore++;
        msg.innerText = `you win! your ${userchoice} beat computer ${cmc}`;
        msg.style.backgroundColor = "green";

    } else {
        cscore.innerText = hossanscore;
        hossanscore++;

        msg.innerText = `you lose! computer ${cmc} beat your ${userchoice}`;
        msg.style.backgroundColor = "yellow"; 
        msg.style.color = "black";
        

    }
}

const computerchoice = () => {
    const choices = ["rock", "paper", "scissors"];
    const random = Math.floor(Math.random() * 3); // বানানের ভুল ঠিক করা হয়েছে (rendom -> random)
    return choices[random];
}

// এখানে const যোগ করা হয়েছে
const playgame = (userchoice) => {
    console.log("user choice is =", userchoice);

    const cmc = computerchoice();
    console.log("computer choice is =", cmc);

    if (userchoice === cmc) {
        draw();
    } else {
        let win = true;
        if (userchoice === "rock") {
            win = cmc === "paper" ? false : true;
        } else if (userchoice === "paper") {
            win = cmc === "scissors" ? false : true;
        } else {
            win = cmc === "paper" ? true : false;
        }
        showWinner(win, userchoice, cmc);
    }
}

usc.forEach((arma) => {
    arma.addEventListener("click", () => {
        const userchoice = arma.getAttribute("id");
        playgame(userchoice);
    });
});