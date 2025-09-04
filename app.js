let listaAmigos = [];

function adicionarAmigo(){
    const listaHTML = document.getElementById("listaAmigos");
    listaHTML.innerHTML = "";

    const novoAmigo = document.getElementById("amigo").value;
    listaAmigos.push(novoAmigo);

    listaAmigos.forEach(amigo => {
        const li = document.createElement("li");
        li.textContent = amigo;
        listaHTML.appendChild(li);
    });
}

function sortearAmigo(){
    const resultadoHTML = document.getElementById("resultado");
    resultadoHTML.innerHTML = "";

    const amigoSorteado = listaAmigos[Math.floor(Math.random() * listaAmigos.length)];
    resultadoHTML.innerHTML = amigoSorteado;
}