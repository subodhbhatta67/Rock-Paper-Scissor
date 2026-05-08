let buttons = document.querySelectorAll(".buttons");
let cobuttons = document.querySelectorAll(".compbuttons");
let resetbtn = document.querySelector(".reset");
let statustext = document.querySelector(".winner");

let choices = ["rock", "paper", "scissor"];

const enablebtns = () =>{
    for(let btn of buttons){
        btn.disabled = false;
    }
    buttons.disabled = false;
}

const disableUserButtons = () =>{
    for(let btn of buttons){
        btn.disabled = true;
    }
}

const compchoices = () => {
    let computer = choices[Math.floor(Math.random() * 3)];
    for(let cbtn of cobuttons){
        if(computer === cbtn.innerText.toLowerCase()){
            cbtn.classList.remove("hide");
        }
        else{
            cbtn.classList.add("hide");
        }
    }
    return computer;
};

const userchoices = () => {
    for (let btn of buttons) {
        btn.addEventListener("click", () => {
            let user;
            user = btn.innerText.toLowerCase();
            console.log("User:", user);

             //we cant use btn.disabled = true here directly 
             // because it works for the buttons you clicked, 
             // but we need when a button is clicked all the buttons to be disabled 

            disableUserButtons();
            let computer = compchoices();
            console.log("Computer:", computer);
            checkresult(user, computer);
            resetall(computer);
        });
    }
};
userchoices();

const checkresult = (user, computer) => {
    if (user === computer) {
        statustext.innerText = "The Game is Draw!";
        return;
    }

    if (
        (user === "rock" && computer === "scissor") ||
        (user === "paper" && computer === "rock") ||
        (user === "scissor" && computer === "paper")
    ) {
        statustext.innerText = `Player wins!  \n You chosed ${user}, Computer chosed ${computer}`;
    } else {
        statustext.innerText = `Player loses!  \n You chosed ${user}, Computer chosed ${computer}`;
    }
};

const resetall = (computer) =>{
    resetbtn.addEventListener("click", () =>{
        statustext.innerText = "";
        enablebtns();
        for(let cbtn of cobuttons){
        if(computer === cbtn.innerText.toLowerCase()){
            cbtn.classList.add("hide");
        }
    }

    })
}