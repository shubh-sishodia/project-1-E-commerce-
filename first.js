
    let divs = document.querySelectorAll(".tun"); // Use a class 'cell' for game cells only
    let button = document.querySelector("#btn1");
    let mst = document.querySelector("#msg");
    let winnerDiv = document.querySelector("#winner");
    let turn0 = true;

const winpatterns = [
    [0,1,2],
    [1,4,7],
    [0,3,6],
    [3,4,5],
    [6,7,8],
    [2,5,8],
    [0,4,8],
    [6,4,2],
];



// let checkwinner = () => {
// for (let pattern of winpatterns){
//     let position1 = divs.pattern[1].innerText;
//     let position2 = divs.pattern[4].innerText;
//     let position3 = divs.pattern[7].innerText;
// }
//       if(position != "", position2 != "", position3 != "");
//       if(position1 === position2 && position2 === position3);{
//       console.log("winner", position1);
       
//       }
// }




document.addEventListener("DOMContentLoaded", () =>{
    divs.forEach((tun) => {
        tun.addEventListener("click", () => {
            console.log("the button was clicked");

            if (turn0) {
                tun.innerText = "o";
                turn0 = false;
                  tun.ariaDisabled = false;
            } else {
                tun.innerText = "x";
                turn0 = true;
                tun.ariaDisabled= false;
       
            
            
            }
            checkwinner();
        });
    });
});




const showwinner = () => {
console.log("winner");
mst.textContent = "congratulations the winner is, " + (turn0 ? "x" : "o");
// winnerDiv.style.display = "block";
winnerDiv.classList.add("winner");

}






const  checkwinner= () => {
for (let pattern of winpatterns){
    let position1 = divs[pattern[0]].innerText;
    let position2 = divs[pattern[1]].innerText;
    let position3 = divs[pattern[2]].innerText;

      if(position1 !== "" && position2 !== "" && position3 !== "") {
        if(position1 === position2 && position2 === position3) {
          console.log("winner", position1);
          showwinner();
        }
      }
   
    
}    
     
}





button.addEventListener("click", () => {
    divs.forEach((tun) => {
        tun.innerText = ""
        tun.ariaDisabled = false;
        winnerDiv.classList.add("winner");
        mst.textContent = "";
    });
    turn0 = true;
});

