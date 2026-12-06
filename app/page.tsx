import { Suspense } from "react";
import Confetti from "./confetti";

export const revalidate = 3600;

async function getPublishedContentsCount(): Promise<number | null> {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1&page=1",
      {
        cache: "force-cache",
        headers: { Accept: "application/json" },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!response.ok) {
      return null;
    }

    const total = response.headers.get("x-pagination-total-rows");
    if (!total) {
      return null;
    }

    const count = Number.parseInt(total, 10);
    return Number.isFinite(count) ? count : null;
  } catch {
    return null;
  }
}

async function PublishedContentsCount() {
  const count = await getPublishedContentsCount();

  if (count === null) {
    return <span>Não foi possível carregar o total de conteúdos agora.</span>;
  }

  return (
    <>
      <strong>{count.toLocaleString("pt-BR")}</strong>
      <span>conteúdos publicados no TabNews</span>
    </>
  );
}

export default function Home() {
  return (
    <main className="construction">
      <Confetti />

      <section className="construction__card" aria-labelledby="title">
        <p className="construction__eyebrow">Em Manutenção</p>
        <h1 id="title">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto.
        </h1>

        <div className="construction__count" aria-live="polite">
          <Suspense
            fallback={
              <span className="construction__count-loading">
                Carregando o total de conteúdos...
              </span>
            }
          >
            <PublishedContentsCount />
          </Suspense>
        </div>

        <a
          className="construction__link"
          href="https://www.tabnews.com.br/"
          target="_blank"
          rel="noreferrer"
        >
          Visitar o TabNews oficial
        </a>
      </section>
    </main>
  );
}
