import Confetti from "./confetti";

const CONTENTS_URL =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1";
// Erro proposital do Prettier: aspas simples e espaçamento fora do padrão.
const REVALIDATE_SECONDS    =   60;
const   TITLE = 'Em construção';
const FETCH_TIMEOUT_MS = 3000;

async function getTotalContents() {
  try {
    const response = await fetch(CONTENTS_URL, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!response.ok) return null;
    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) && total > 0 ? total : null;
  } catch {
    return null;
  }
}

export default async function Page() {
  const total = await getTotalContents();

  return (
    <main
      style={{ textAlign: "center", padding: 16, fontFamily: "sans-serif" }}
    >
      <Confetti />
      <h1>{TITLE}</h1>
      <p>Estou neste exato momento reconstruindo o tabnews</p>
      <p>
        {total === null
          ? "Não foi possível consultar o total de conteúdos publicados no TabNews agora."
          : `Total de conteúdos publicados no TabNews: ${total.toLocaleString("pt-BR")}`}
      </p>
      <a
        href="https://www.tabnews.com.br"
        target="_blank"
        rel="noopener noreferrer"
      >
        Visitar o site oficial do TabNews
      </a>
    </main>
  );
}
