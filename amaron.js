let setting = document.querySelector("#settings");
let settings = document.querySelector(".settings");
let listoptions = document.querySelector("#setting");
let body = document.querySelector("body");
let mode = document.querySelector("#hey");
let here = document.querySelector("#here");
let theme = document.querySelector("#theme");
const mons = document.querySelectorAll(".mon");
const sections = document.querySelectorAll(".you");


settings.addEventListener("click",()=>{
    if(listoptions.style.display == "none"){
        listoptions.style.display = "block"
    }
else{
    listoptions.style.display = "none"
}
});


body.addEventListener("click",(e)=>{
    if(e.target.id != "settings" && e.target.id != "setting"){
        listoptions.style.display = "none"
    }    
});





const lightmode = ()=>{
    document.body.style.backgroundColor = "#E2E5E5";
    sections.forEach((section) => {
        section.style.backgroundColor = "#f5f5f5";
    });
    mons.forEach((mon) => {
        mon.style.backgroundColor = "#f5f5f5";
    });
}


const darkmode = () => {
    document.body.style.backgroundColor = "#303030";
     sections.forEach((section) => {
        section.style.backgroundColor = "#1F1F1F";
    });
    mons.forEach((mon) => {
        mon.style.backgroundColor = "#1F1F1F";
    });
}


mode.addEventListener("click", () => {

// if (sections[0].style.backgroundColor === "#1F1F1F" || sections[0].style.backgroundColor === "rgb(31, 31, 31)" || sections[0].style.backgroundColor === "") 
    if (sections[0].style.backgroundColor === "#1F1F1F" || sections[0].style.backgroundColor === "rgb(31, 31, 31)")
    {
  
    lightmode();
} else {
  
    darkmode();
}

});