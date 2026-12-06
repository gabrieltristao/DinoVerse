
export function renderMuseum() {
  return `
    <main class="welcome-screen">
      <header class="topbar">
        <a class="logo" href="#">
          <span class="logo-symbol">D</span>
          <span>DinoVerse</span>
        </a>

        <span class="topbar-label">MUSEU VIRTUAL</span>
      </header>

      <section class="hero">
        <div class="hero-content">
          <span class="eyebrow">UMA JORNADA PELA PRÉ-HISTÓRIA</span>

          <h1>
            O passado<br />
            <span>ganha vida.</span>
          </h1>

          <p>
            Explore um universo onde ciência e tecnologia se encontram.
            Conheça criaturas extraordinárias e descubra os segredos
            de milhões de anos de história.
          </p>

          <button class="enter-button" id="enterMuseum">
            Explorar o museu <span>→</span>
          </button>

          <div class="hero-footer">
            <span>EXPERIÊNCIA INTERATIVA</span>
            <span>2D + 3D</span>
          </div>
        </div>

        <div class="hero-visual">
          <div class="visual-circle">
            <span class="visual-symbol">✧</span>
            <span class="visual-caption">ERA MESOZOICA</span>
          </div>
        </div>
      </section>

      <footer class="page-footer">
        <span>DINOVERSE © 2026</span>
        <span>DESCUBRA. EXPLORE. APRENDA.</span>
      </footer>
    </main>
  `;
}
