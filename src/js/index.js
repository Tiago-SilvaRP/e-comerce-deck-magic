const botaoFiltrar = document.querySelector('.btn-filtrar');

botaoFiltrar.addEventListener("click", aplicarFiltros);

function aplicarFiltros() {
    const categoriaSelecionada = pegarCartaSelecionada();
    const precoMaximoSelecionado = pegarPrecoMaximoSelecionado();
    const cartas = pegarCartas();

    cartas.forEach(carta => {
        const categoriaValida = verificarCategoria(carta, categoriaSelecionada);
        const precoValido = verificarPreco(carta, precoMaximoSelecionado);

        const deveMostrarCarta = categoriaValida && precoValido;

        mostarOuEsconderCarta(carta, deveMostrarCarta)
    });
}

function pegarCartas() {
    return document.querySelectorAll('.carta');
}

function pegarCartaSelecionada() {
    return document.getElementById('categoria').value.trim().toLowerCase();
}

function pegarPrecoMaximoSelecionado() {
    return document.getElementById('preco').value.trim().toLowerCase();
}

function verificarCategoria(carta, categoriaSelecionada) {
    const categoriaCarta = carta.dataset.categoria;
    return categoriaSelecionada === "" || categoriaSelecionada.toLowerCase() === categoriaCarta.toLowerCase();
}

function verificarPreco(carta, precoMaximoSelecionado) {
    const precoCarta = carta.dataset.preco;
    return precoMaximoSelecionado === "" || parseFloat(precoCarta) <= parseFloat(precoMaximoSelecionado);
}

function mostarOuEsconderCarta(carta, deveMostrarCarta) {
    if (deveMostrarCarta) {
        carta.classList.add('mostrar');
        carta.classList.remove('esconder');
    } else {
        carta.classList.remove('mostrar');
        carta.classList.add('esconder');
    }
}