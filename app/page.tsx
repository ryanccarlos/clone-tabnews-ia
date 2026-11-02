"use client";

import Image from "next/image";
import { useState } from "react";

const dialogos = [
  {
    icone: "☼",
    nome: "Fi de Vicente · monge",
    fala: "Já cantei para multidões. Hoje, prefiro ouvir o silêncio... ele costuma saber onde a paz se esconde.",
  },
  {
    icone: "⚔",
    nome: "Dante · ladino meio-vampírico",
    fala: "Minha religião me ensinou que ninguém se perde para sempre. Só preciso encontrar meus companheiros antes do próximo amanhecer.",
  },
  {
    icone: "☾",
    nome: "Kisnno · clériga élfica",
    fala: "Eu não me lembro de quem fui. Talvez os deuses tenham me trazido até vocês para que eu descubra.",
  },
  {
    icone: "✧",
    nome: "Patricinha · bárbara",
    fala: "Se a gente não sabe para onde vai, é só escolher uma direção bem bonita! Fi, você acha que o norte combina comigo?",
  },
];

export default function Home() {
  const [mensagem, setMensagem] = useState("");

  return (
    <main className="pagina">
      <section className="hero" aria-labelledby="titulo">
        <div className="hero__conteudo">
          <p className="eyebrow">Crônicas da Fronteira</p>
          <h1 id="titulo">Histórias ao redor da fogueira</h1>
        </div>
        <Image
          className="hero__imagem"
          src="/assets/images/historias-fogueira.png"
          alt="Quatro aventureiros conversando ao redor de uma fogueira durante a noite"
          width={1536}
          height={1024}
          priority
        />
      </section>

      <section className="capitulo" id="capitulo" aria-labelledby="capitulo-titulo">
        <div className="capitulo__cabecalho">
          <p className="eyebrow">Capítulo I · Memórias à meia-luz</p>
          <h2 id="capitulo-titulo">O fogo ilumina o que foi esquecido</h2>
          <p>
            Quatro caminhos, uma religião e os segredos que só a noite tem
            coragem de revelar.
          </p>
        </div>

        <div className="dialogos">
          {dialogos.map((dialogo) => (
            <article className="dialogo" key={dialogo.nome}>
              <div className="dialogo__icone" aria-hidden="true">
                {dialogo.icone}
              </div>
              <div>
                <h3>{dialogo.nome}</h3>
                <p>“{dialogo.fala}”</p>
              </div>
            </article>
          ))}
        </div>

        <button
          className="botao botao--historia"
          type="button"
          onClick={() =>
            setMensagem(
              "Ao amanhecer, a torre surgiu entre a neblina. A aventura continua...",
            )
          }
          disabled={Boolean(mensagem)}
        >
          {mensagem ? "A aventura começou ✦" : "Acender a próxima lembrança ✦"}
        </button>
        <p className="mensagem" role="status" aria-live="polite">
          {mensagem}
        </p>
      </section>

      <footer>
        <span aria-hidden="true">✦</span> Toda grande aventura começa com uma
        história.
      </footer>
    </main>
  );
}
