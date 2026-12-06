
export function renderNavigation() {
  return `
    <aside class="sidebar">
      <div class="sidebar-logo">
        <span class="logo-symbol">D</span>
        <div>
          <strong>DinoVerse</strong>
          <small>MUSEU VIRTUAL</small>
        </div>
      </div>

      <div class="menu-section">
        <span class="menu-label">EXPLORAÇÃO</span>

        <button class="menu-item active" data-period="home">
          <span>⌂</span> Visão geral
        </button>

        <button class="menu-item" data-period="triassico">
          <span>◈</span> Triássico
        </button>

        <button class="menu-item" data-period="jurassico">
          <span>◈</span> Jurássico
        </button>

        <button class="menu-item" data-period="cretaceo">
          <span>◈</span> Cretáceo
        </button>
      </div>

      <div class="sidebar-bottom">
        <div class="fossil-status">
          <span class="fossil-orb">🧬</span>
          <div>
            <strong>FOSSIL</strong>
            <small>Assistente virtual</small>
          </div>
        </div>
      </div>
    </aside>
  `;
}
