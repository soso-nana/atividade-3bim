let alterado = false

function alterarTexto() {
    const titulo = document.querySelector("h1");
    titulo.addEventListener("click", alterarTexto)

    if (alterado == false) {
        titulo.textContent = "O texto foi alterado";
        alterado = true;
    } else {
        titulo.textContent = "Revisão terceiro bimestre";
        alterado = false;
    }
}