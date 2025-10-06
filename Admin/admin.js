// Protege a página: exige login
function protegerPagina() {
  const usuario = localStorage.getItem("usuarioLogado");
  if (!usuario) {
    alert("Você precisa estar logado para acessar o painel de administração.");
    window.location.href = "../Login/login.html";
  }
}
protegerPagina();

// Cadastra novo produto
document.getElementById("form-produto").addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const descricao = document.getElementById("descricao").value.trim();
  const preco = document.getElementById("preco").value.trim();
  const imagem = document.getElementById("imagem").value.trim();

  if (!nome || !descricao || !preco || !imagem) {
    alert("Preencha todos os campos.");
    return;
  }

  const produto = { nome, descricao, preco, imagem };
  const produtos = JSON.parse(localStorage.getItem("produtos")) || [];
  produtos.push(produto);
  localStorage.setItem("produtos", JSON.stringify(produtos));

  alert("Produto adicionado com sucesso!");
  this.reset();
  carregarProdutos();
});

// Exibe os produtos cadastrados
function carregarProdutos() {
  const lista = document.getElementById("lista-produtos");
  const produtos = JSON.parse(localStorage.getItem("produtos")) || [];

  lista.innerHTML = "";

  if (produtos.length === 0) {
    lista.innerHTML = "<p class='text-center'>Nenhum produto cadastrado.</p>";
    return;
  }

  produtos.forEach((produto, index) => {
    const card = document.createElement("div");
    card.className = "col-md-4 mb-4";
    card.innerHTML = `
      <div class="card h-100 text-center">
        <img src="${produto.imagem}" class="card-img-top" alt="${produto.nome}">
        <div class="card-body">
          <h5 class="card-title">${produto.nome}</h5>
          <p class="card-text">${produto.descricao}</p>
          <p class="card-text fw-bold">${produto.preco}</p>
          <button class="btn btn-danger" onclick="removerProduto(${index})">Remover</button>
        </div>
      </div>
    `;
    lista.appendChild(card);
  });
}

// Remove produto
function removerProduto(index) {
  const produtos = JSON.parse(localStorage.getItem("produtos")) || [];
  produtos.splice(index, 1);
  localStorage.setItem("produtos", JSON.stringify(produtos));
  carregarProdutos();
}

// Inicializa a lista ao carregar a página
carregarProdutos();
