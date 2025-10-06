// Exibe nome do usuário logado na Home
const usuario = JSON.parse(localStorage.getItem("usuarioLogado"));
if (usuario) {
  const boasVindas = document.createElement("h2");
  boasVindas.textContent = `Bem-vinda, ${usuario.nome}!`;
  document.querySelector(".hero-texto").appendChild(boasVindas);
}

// Carrega produtos em destaque
function carregarDestaques() {
  const produtos = JSON.parse(localStorage.getItem("produtos")) || [];
  const grid = document.querySelector(".grid-produtos");
  grid.innerHTML = "";

  const destaques = produtos.slice(0, 2); // mostra os 2 primeiros

  destaques.forEach((produto, index) => {
    const card = document.createElement("article");
    card.className = "card-produto";
    card.innerHTML = `
      <img src="${produto.imagem}" alt="${produto.nome}" />
      <h2>${produto.nome}</h2>
      <h4>${produto.descricao}</h4>
      <p>${produto.preco}</p>
      <button class="btn-adicionar" data-index="${index}">Adicionar ao Carrinho</button>
    `;
    grid.appendChild(card);
  });

  ativarBotaoCarrinho(destaques);
}

// Adiciona ao carrinho
function ativarBotaoCarrinho(produtos) {
  document.querySelectorAll(".btn-adicionar").forEach((botao) => {
    botao.addEventListener("click", () => {
      const index = botao.getAttribute("data-index");
      const produto = produtos[index];

      let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
      carrinho.push(produto);
      localStorage.setItem("carrinho", JSON.stringify(carrinho));

      alert(`${produto.nome} foi adicionado ao carrinho!`);
    });
  });
}

carregarDestaques();
