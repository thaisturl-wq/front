// Protege a página: exige login
function protegerPagina() {
  const usuario = localStorage.getItem("usuarioLogado");
  if (!usuario) {
    alert("Você precisa estar logado para acessar o checkout.");
    window.location.href = "../Login/login.html";
  }
}
protegerPagina();

// Exibe resumo da compra
function carregarResumo() {
  const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  const resumo = document.getElementById("resumo-carrinho");
  const total = document.getElementById("total");

  resumo.innerHTML = "";
  let soma = 0;

  carrinho.forEach((produto) => {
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
        </div>
      </div>
    `;
    resumo.appendChild(card);
  });

  total.textContent = `Total: R$ ${soma.toFixed(2).replace(".", ",")}`;
}

// Finaliza o pedido
document.getElementById("form-checkout").addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const endereco = document.getElementById("endereco").value.trim();
  const pagamento = document.getElementById("pagamento").value;

  if (!nome || !email || !endereco || !pagamento) {
    alert("Por favor, preencha todos os campos.");
    return;
  }

  alert("Pedido confirmado com sucesso!");
  localStorage.removeItem("carrinho");
  window.location.href = "../index.html";
});

carregarResumo();
