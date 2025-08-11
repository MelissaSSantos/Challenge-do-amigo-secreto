let amigos = [];

function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    if (nome === "") {
        alert("Por favor insira um nome válido.");
        return;
    }

    amigos.push(nome);

    atualizarLista();

    input.value = "";

}

function atualizarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    amigos.forEach(function(nome) {
        const li = document.createElement("li");
        li.textContent = nome;
        lista.appendChild(li);
    });
}

function sortearAmigo() {
    if (amigos.length === 0) {
        alert("A lista está vazia. Adicione alguns nomes antes de sortear.");
        return;
    }

    const indiceSorteado = Math.floor(Math.random() * amigos.length);

    const nomeSorteado = amigos[indiceSorteado];

    document.getElementById("resultado").innerHTML = `Amigo sorteado: <strong>${nomeSorteado}</strong>`;
}