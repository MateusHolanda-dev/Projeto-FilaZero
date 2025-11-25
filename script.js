let fila = [];

function iniciarSistema() {
  window.scrollTo({
    top: document.body.scrollHeight,
    behavior: "smooth"
  });
}

function adicionarPessoa() {
  const nome = document.getElementById("nomeInput").value.trim();
  if (nome === "") return;
  fila.push(nome);
  atualizarFila();
  document.getElementById("nomeInput").value = "";
}

function chamarProximo() {
  if (fila.length === 0) return;
  fila.shift();
  atualizarFila();
}

function atualizarFila() {
  const lista = document.getElementById("listaFila");
  lista.innerHTML = "";
  fila.forEach((pessoa, index) => {
    const item = document.createElement("li");
    item.textContent = `${index + 1}º - ${pessoa}`;
    lista.appendChild(item);
  });
}
