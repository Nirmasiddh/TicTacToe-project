let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newGame = document.querySelector("#new");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turn0 = true; //chance of which player

const winpatterns = [ // winning patter stored in a 2D array
    [0 , 1 , 2],
    [3 , 4 , 5],
    [6 , 7 , 8],
    [0 , 3 , 6],
    [1 , 4 , 7],
    [2 , 5 , 8],
    [2 , 4 , 6],
    [0 , 4 , 8]
];
// As we know that boxes is an array to access each element of that array we use forEach to access each element of that array
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        let count=0;
        count++;
        console.log(count);
        if(turn0){
            box.innerText = "0";
            turn0 = false;
        }
        else{
            box.innerText = "X";
            turn0 = true;
        }
        box.disabled = true;  // Ek bar button daba dene ke baad phir se us pe click nahi hoga

        checkwinner(); // winner check karne ke liye ek function
    })
})

const resetGame = () => {
    turn0 = true;
    enablebox();
    msgContainer.classList.add("hide");
}

const disabledbox = () =>{
    for(box of boxes){
        box.disabled = true;
    }
};

const enablebox = () =>{
    for(box of boxes){
        box.disabled = false;
        box.innerText="";
    }
};

const showwinner = (winner) =>{
    msg.innerText = `Congratutions, winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disabledbox();
}

const checkwinner = () => {
    for(let pattern of winpatterns){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                console.log("winner")
                showwinner(pos1Val);
            }
        }
    }
};

newGame.addEventListener("click" , resetGame);
reset.addEventListener("click" , resetGame);