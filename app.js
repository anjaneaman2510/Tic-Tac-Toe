let boxes = document.querySelectorAll("#btn");
let resetbtn = document.querySelector("#reset");
let msgContainer=document.querySelector(".msg-container")
let turnO=true;
let msg=document.querySelector(".msg");


let winPatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

boxes.forEach((btn) =>{
    btn.addEventListener("click",()=>{
        
        if(turnO)
        {
            btn.innerText="O";
            turnO=false;
        }
        else
        {
             btn.innerText="X";
             turnO=true;
        }
        btn.disabled=true;

        checkWinner();
    }
)
});
const disableBtn=()=>
{
    for(let b of btn)
    {
        b.disabled=true;
    }
}

const enableBtn=()=>
{
    for(let b of btn)
    {
        b.disabled=false;
        b.innerText="";
    }
}
 const resetGame=()=>{
    turnO=true;
    enableBtn();
    msg.innerText="";
     msgContainer.classList.add("hide");

 }
resetbtn.addEventListener("click",()=>{
    resetGame();
})
const showWinner=( winner)=>{
   msg.innerText=`Congratulations, Winner is ${winner}`;
   msgContainer.classList.remove("hide");
   disableBtn();
}
 const checkWinner= () =>{
     for(let pattern of winPatterns)
     {
        let p1V=btn[pattern[0]].innerText;
        let p2V=btn[pattern[1]].innerText;
        let p3V=btn[pattern[2]].innerText;

        if(p1V != "" && p2V !="" && p3V !="")
        {
            if(p1V === p2V && p1V===p3V)
            {
                showWinner(p1V);

            }
        }
     }
 }    