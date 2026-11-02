const botoes = document.querySelectorAll("button");

botoes.forEach((botao) => {
  botao.addEventListener("click", () => {
    botao.textContent = "Adicionado!";
  });
});
