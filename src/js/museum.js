
export function renderMuseum() {
  return `
    <main class="welcome-screen">

      <video
        class="welcome-video"
        autoplay
        muted
        loop
        playsinline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/videos/dinoverso-intro.mp4" type="video/mp4" />
      </video>

      <div class="welcome-overlay" aria-hidden="true"></div>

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
      </section>

      <footer class="page-footer">
      </footer>
    </main>
  `;
}
