// Protege a página: exige login
function protegerPagina() {
  const usuario = localStorage.getItem("usuarioLogado");
  if (!usuario) {
    alert("Você precisa estar logado para acessar o carrinho.");
    window.location.href = "../Login/login.html";
  }
}
protegerPagina();

// Exibe os produtos do carrinho
function carregarCarrinho() {
  const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  const lista = document.getElementById("lista-carrinho");
  const vazio = document.getElementById("carrinho-vazio");
  const total = document.getElementById("total");

  lista.innerHTML = "";
  let soma = 0;

  if (carrinho.length === 0) {
    vazio.style.display = "block";
    total.textContent = "";
    return;
  }

  vazio.style.display = "none";

  carrinho.forEach((produto, index) => {
    const precoNumerico = parseFloat(produto.preco.replace("R$", "").replace(",", "."));
    soma += precoNumerico;

    const card = document.createElement("div");
    card.className = "col-md-4 mb-4";
    card.innerHTML = `
      <div class="card h-100 text-center">
        <img src="${produto.imagem}" class="card-img-top" alt="${produto.nome}">
        <div class="card-body">
          <h5 class="card-title">${produto.nome}</h5>
          <p class="card-text">${produto.descricao}</p>
          <p class="card-text fw-bold">${produto.preco}</p>
          <button class="btn btn-danger" onclick="removerItem(${index})">Remover</button>
        </div>
      </div>
    `;
    lista.appendChild(card);
  });

  total.textContent = `Total: R$ ${soma.toFixed(2).replace(".", ",")}`;
}

// Remove um item do carrinho
function removerItem(index) {
  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  carrinho.splice(index, 1);
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  carregarCarrinho();
}

carregarCarrinho();

