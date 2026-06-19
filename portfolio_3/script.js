document.addEventListener("DOMContentLoaded", () => {

    const botaoEntrar = document.getElementById("entrar-btn");
    const tela = document.getElementById("tela-inicial");

    if (!botaoEntrar || !tela) return;

    botaoEntrar.addEventListener("click", () => {

        tela.style.opacity = "0";
        tela.style.transition = "0.6s ease";

        setTimeout(() => {
            tela.style.display = "none";
        }, 600);

    });

});

document.addEventListener("DOMContentLoaded", () => {

    const botao = document.getElementById("entrar-btn");
    const tela = document.getElementById("tela-inicial");

    if (!botao || !tela) return;

    botao.addEventListener("click", () => {

        tela.style.opacity = "0";
        tela.style.transition = "0.8s ease";

        setTimeout(() => {

            tela.style.display = "none";

            criarEstrelas();

        }, 800);

    });

});


function criarEstrelas(){

    for(let i = 0; i < 40; i++){

        const estrela = document.createElement("div");

        estrela.classList.add("estrela");

        const simbolos = ["✦","✧","★","⋆","✩"];

        estrela.innerHTML =
        simbolos[Math.floor(Math.random() * simbolos.length)];

        estrela.style.left = Math.random() * 100 + "vw";

        estrela.style.animationDuration =
        (Math.random() * 2 + 2) + "s";

        document.body.appendChild(estrela);

        setTimeout(() => {
            estrela.remove();
        }, 4000);

    }

}