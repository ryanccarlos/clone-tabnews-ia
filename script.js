const botao = document.querySelector("#proximo-capitulo");
const mensagem = document.querySelector("#mensagem");

botao.addEventListener("click", () => {
  mensagem.textContent =
    "Ao amanhecer, a torre surgiu entre a neblina. A aventura continua...";
  botao.textContent = "A aventura começou ✦";
  botao.disabled = true;
});
