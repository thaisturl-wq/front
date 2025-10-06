// Seleciona todos os botões de adicionar ao carrinho
const botoes = document.querySelectorAll(".btn-adicionar");

botoes.forEach((botao) => {
  botao.addEventListener("click", () => {
    // Encontra o card do produto
    const card = botao.closest(".card-produto");

    // Extrai os dados do produto
    const nome = card.querySelector("h2").textContent;
    const descricao = card.querySelector("h4").textContent;
    const preco = card.querySelector("p").textContent;
    const imagem = card.querySelector("img").getAttribute("src");

    const produto = { nome, descricao, preco, imagem };

    // Adiciona ao carrinho no localStorage
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    carrinho.push(produto);
    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    alert(`${nome} foi adicionado ao carrinho!`);
  });
});

