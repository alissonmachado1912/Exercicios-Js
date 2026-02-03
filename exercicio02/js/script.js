function criar() {
    const azul = document.createElement("div");
    azul.classList.add("azul");

    const vermelho = document.createElement("div");
    vermelho.classList.add("vermelho");

    azul.appendChild(vermelho);
    document.body.appendChild(azul);
}
