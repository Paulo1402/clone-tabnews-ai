import Link from "next/link";

async function getPostCount() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1&page=1",
      { next: { revalidate: 300 }, signal: AbortSignal.timeout(5000) },
    );

    if (!response.ok) return null;

    const total = response.headers.get("x-pagination-total-rows");
    if (total === null || !/^\d+$/.test(total)) return null;

    const count = Number(total);
    return Number.isSafeInteger(count) ? count : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const postCount = await getPostCount();

  return (
    <div className="site-shell">
      <header className="site-header">
        <Link className="brand" href="/" aria-label="TabNews Clone, início">
          <span className="brand-icon" aria-hidden="true">
            t<span>n</span>
          </span>
          <span>
            TabNews<span className="brand-suffix"> / clone</span>
          </span>
        </Link>
        <span className="project-label">UM PROJETO PARA APRENDER</span>
      </header>

      <main>
        <section className="hero" aria-labelledby="page-title">
          <div className="hero-copy">
            <span className="status">
              <span aria-hidden="true" /> EM CONSTRUÇÃO
            </span>
            <h1 id="page-title">
              Grandes ideias.
              <br />
              Uma linha de
              <br />
              <span>código por vez.</span>
            </h1>
            <p className="intro">
              Estamos reconstruindo o TabNews do zero.
              <br className="desktop-break" />
              Um espaço para aprender, compartilhar conhecimento
              <br className="desktop-break" />e transformar curiosidade em
              código.
            </p>
            <a
              className="official-link"
              href="https://www.tabnews.com.br/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Conheça o TabNews oficial <span aria-hidden="true">↗</span>
            </a>
            <p className="link-note">
              Enquanto construímos por aqui, a conversa continua por lá.
            </p>
          </div>

          <div className="construction-art" aria-hidden="true">
            <div className="art-caption">
              <span>WORK IN PROGRESS</span>
              <span>001</span>
            </div>
            <div className="code-window">
              <div className="window-bar">
                <span />
                <span />
                <span />
                <small>tabnews / em-construcao</small>
              </div>
              <div className="code-body">
                <div>
                  <i>01</i>
                  <span className="code-muted">
                    {"// Toda comunidade começa"}
                  </span>
                </div>
                <div>
                  <i>02</i>
                  <span className="code-muted">
                    {"// com uma primeira ideia."}
                  </span>
                </div>
                <div>
                  <i>03</i>
                </div>
                <div>
                  <i>04</i>
                  <span>
                    <b>const</b> projeto = &#123;
                  </span>
                </div>
                <div>
                  <i>05</i>
                  <span>
                    &nbsp; nome: <em>&quot;TabNews Clone&quot;</em>,
                  </span>
                </div>
                <div>
                  <i>06</i>
                  <span>
                    &nbsp; status: <em>&quot;construindo&quot;</em>,
                  </span>
                </div>
                <div>
                  <i>07</i>
                  <span>
                    &nbsp; curiosidade: <b>Infinity</b>
                  </span>
                </div>
                <div>
                  <i>08</i>
                  <span>&#125;;</span>
                </div>
                <div>
                  <i>09</i>
                </div>
                <div>
                  <i>10</i>
                  <span>
                    aprender<span className="code-muted">()</span>;
                    <span className="cursor" />
                  </span>
                </div>
              </div>
            </div>
            <div className="build-tag">
              <span>↳</span> aprendendo na prática
            </div>
            <div className="art-baseline">
              IDEIA <span>→</span> CÓDIGO <span>→</span> COMUNIDADE
            </div>
          </div>
        </section>

        <section className="community" aria-labelledby="community-title">
          <div className="community-description">
            <span className="eyebrow">
              A INSPIRAÇÃO VEM DE UMA COMUNIDADE REAL
            </span>
            <h2 id="community-title">Conhecimento que não para de crescer.</h2>
            <p>
              O TabNews oficial já conecta pessoas por meio de ideias, histórias
              e tecnologia.
            </p>
          </div>
          <div className="post-stat">
            <span className="stat-value">
              {postCount === null ? "—" : postCount.toLocaleString("pt-BR")}
            </span>
            <span className="stat-label">posts no TabNews oficial</span>
            <span className="stat-note">
              {postCount === null
                ? "Contagem temporariamente indisponível"
                : "Fonte: API oficial · atualização a cada 5 min"}
            </span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>Feito de curiosidade e código.</span>
        <span>Projeto de estudo independente, inspirado no TabNews.</span>
      </footer>
    </div>
  );
}
