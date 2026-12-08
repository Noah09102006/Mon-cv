const txt="Informatique de Gestion Genie Logiciel et Intelligence Artificielle";
const titre=document.getElementById("filiere");

let i=0;
const timer =setInterval (()=>{
    titre.textContent+=txt[i];
    i++;
    if(i>=txt.length){
        clearInterval(timer);
    }
},70);