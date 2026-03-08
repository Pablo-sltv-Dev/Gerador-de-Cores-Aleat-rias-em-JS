const txt_cor = document.getElementById("cr_atl")
const body_style = window.getComputedStyle(document.body);
const cor_inicial = body_style.backgroundColor;
// console.log(cor_inicial)
txt_cor.textContent = cor_inicial;
const bto_vltr = document.getElementById("rst");


bto_vltr.addEventListener("click", ()=>{
    document.body.style.backgroundColor = "#3a4163";
    txt_cor.textContent = "#3A4163";

})

function cor_atual(texto){
    txt_cor.textContent = texto;
}
function nmr_ale(){return Math.floor(Math.random() * 255);}

function cor_aleatoria(){
    // o limite de todos é 255

    let red = nmr_ale();
    let green = nmr_ale();
    let blue = nmr_ale();
    // console.log(` red : ${red}\n green: ${green}\nBlue: ${blue}`)
    return {"r": red, "g":green, "b":blue}
}


document.getElementById("bto_cor").addEventListener("click", ()=>{
    const cor = cor_aleatoria();
    
    document.body.style.backgroundColor = "rgb("+cor["r"]+","+ cor['g']+","+ cor['b']+")";
    cor_atual(cor["r"]+","+ cor['g']+","+ cor['b']);
})





