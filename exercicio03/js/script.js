function azul() {
    document.body.classList.remove("vermelhoFundo", "verdeFundo");
    document.body.classList.add("azulFundo");
}

function vermelho() {
    document.body.classList.remove("azulFundo", "verdeFundo");
    document.body.classList.add("vermelhoFundo");
}

function verde() {
    document.body.classList.remove("azulFundo", "vermelhoFundo");
    document.body.classList.add("verdeFundo");
}
