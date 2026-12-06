
const periods = {
  triassico: {
    name: 'Triássico',
    subtitle: 'O surgimento dos dinossauros',
    years: '252 a 201 milhões de anos atrás',
    image: '/images/periods/triassico.png',
    description:
      'Explore o período em que os primeiros dinossauros surgiram.',
    dinosaurs: [
      { id: 'herrerasaurus', name: 'Herrerasaurus' },
      { id: 'coelophysis', name: 'Coelophysis' },
      { id: 'plateosaurus', name: 'Plateosaurus' }
    ]
  },

  jurassico: {
    name: 'Jurássico',
    subtitle: 'A ascensão dos gigantes',
    years: '201 a 145 milhões de anos atrás',
    image: '/images/periods/jurassico.png',
    description:
      'Conheça os enormes saurópodes, estegossauros e grandes predadores.',
    dinosaurs: [
      { id: 'diplodocus', name: 'Diplodocus' },
      { id: 'stegosaurus', name: 'Stegosaurus' },
      { id: 'allosaurus', name: 'Allosaurus' }
    ]
  },

  cretaceo: {
    name: 'Cretáceo',
    subtitle: 'Os últimos grandes dinossauros',
    years: '145 a 66 milhões de anos atrás',
    image: '/images/periods/cretaceo.png',
    description:
      'Descubra alguns dos dinossauros mais conhecidos do planeta.',
    dinosaurs: [
      { id: 'tyrannosaurus', name: 'Tyrannosaurus rex' },
      { id: 'triceratops', name: 'Triceratops' },
      { id: 'spinosaurus', name: 'Spinosaurus' }
    ]
  }
};

export function selectDinosaurCard(index) {
  const cards = document.querySelectorAll('.dinosaur-card');

  if (!cards.length) return null;

  const selectedIndex = Math.max(
    0,
    Math.min(index, cards.length - 1)
  );

  cards.forEach((card, i) => {
    const selected = i === selectedIndex;

    card.classList.toggle('selected', selected);
    card.setAttribute('aria-pressed', String(selected));
  });

  return cards[selectedIndex].dataset.dinosaur;
}

export function getSelectedDinosaurId() {
  const selectedCard = document.querySelector(
    '.dinosaur-card.selected'
  );

  return selectedCard?.dataset.dinosaur || null;
}

export function renderPeriod(periodId) {
  const period = periods[periodId];

  if (!period) return renderHome();

  return `
    <section class="museum-content">
      <span class="eyebrow">
        EXPLORAÇÃO / ${period.name.toUpperCase()}
      </span>

      <h1>${period.name}</h1>
      <h2>${period.subtitle}</h2>

      <p class="period-years">${period.years}</p>
      <p class="period-description">${period.description}</p>

      <div class="dinosaur-section">
        <h3>Dinossauros em destaque</h3>

        <p class="selection-instruction">
          Use movimentos horizontais para selecionar um dinossauro.
        </p>

        <div class="dinosaur-list">
          ${period.dinosaurs.map((dinosaur, index) => `
            <button
              class="dinosaur-card ${index === 0 ? 'selected' : ''}"
              data-dinosaur="${dinosaur.id}"
              data-dinosaur-index="${index}"
              aria-pressed="${index === 0}"
              type="button"
            >
              <div class="dinosaur-art">
                <img
                  src="/images/dinosaurs/${dinosaur.id}.png"
                  alt="${dinosaur.name}"
                  loading="lazy"
                >
              </div>

              <h4>${dinosaur.name}</h4>

              <span>Conhecer dinossauro →</span>
            </button>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderHome() {
  return `
    <section class="museum-content home-content">
      <span class="eyebrow">BEM-VINDO AO DINOVERSE</span>

      <h1>Uma viagem por milhões de anos.</h1>

      <p>
        Escolha um período e descubra os dinossauros
        que dominaram a Terra.
      </p>

      <div class="period-cards">

        ${Object.entries(periods).map(([id, period], index) => `
          <button
            class="period-card"
            data-period="${id}"
            type="button"
          >
            <div class="period-card-image">
              <img
                src="${period.image}"
                alt="Paisagem representando o período ${period.name}"
                loading="lazy"
              >
            </div>

            <div class="period-card-content">
              <span>0${index + 1}</span>
              <h2>${period.name}</h2>
              <p>${period.subtitle}</p>
              <small>${period.years}</small>
            </div>
          </button>
        `).join('')}

      </div>
    </section>
  `;
}
