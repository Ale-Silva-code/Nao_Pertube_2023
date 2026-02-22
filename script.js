
let style = document.querySelector("body");
let them = document.getElementById("theme");
let header = document.querySelector("header");

//Mudar o tema
function mudar(theme){
    let n = theme.value;
    if(n == 0){
        style.style.setProperty("--background", "#0A0A0A");
        style.style.setProperty("--cor", "#fff");
        style.style.setProperty("--sombra", "#00000091");
        them.innerHTML="<img src='./assets/StarWhite.png' alt='Black Star'>"
        them.setAttribute('value', 1);
    }else{
        if(n==1){
            style.style.setProperty("--background", "#fff");
            style.style.setProperty("--cor", "#000");
            style.style.setProperty("--sombra", "#00000040");
            them.innerHTML="<img src='./assets/StarBlack.png' alt='Black Star'>"
            them.setAttribute('value', 0);
        }
    }
    
}