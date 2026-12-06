
import './css/style.css';

import { renderMuseum } from './js/museum.js';
import { renderNavigation } from './js/navigation.js';

import {
  renderHome,
  renderPeriod,
  selectDinosaurCard,
  getSelectedDinosaurId
} from './js/periods.js';

import {
  dinosaurs,
  renderDinosaur,
  initializeDinosaurViewers
} from './js/species.js';

import {
  renderFossil,
  initializeFossil,
  toggleFossil
} from './js/fossil.js';

import { initializeGestures } from './js/gestures.js';

import {
  rotateGestureModels,
  zoomGestureModels
} from './js/viewer3d.js';

const app = document.querySelector('#app');

initializeFossil(app);

let currentScreen = 'welcome';
let selectedDinosaurIndex = 0;

// Registra a tela atual no histórico do navegador.
function saveHistory(view, data = {}, push = true) {
  const state = {
    dinoVerse: true,
    view,
    ...data
  };

  if (push) {
    history.pushState(state, '', location.href);
  } else {
    history.replaceState(state, '', location.href);
  }
}

function createWelcomeGuideSlot() {
  const welcomeScreen = app.querySelector('.welcome-screen');

  if (!welcomeScreen) return;

  const slot = document.createElement('div');
  slot.id = 'gestureGuideSlot';

  const hero = welcomeScreen.querySelector('.hero');

  if (hero) {
    welcomeScreen.insertBefore(slot, hero);
  } else {
    welcomeScreen.prepend(slot);
  }
}

function showWelcome(push = true) {
  currentScreen = 'welcome';

  saveHistory('welcome', {}, push);

  document.body.classList.add('welcome-active');

  app.innerHTML = renderMuseum();

  createWelcomeGuideSlot();
}

function showMuseum(push = true) {
  currentScreen = 'museum';

  saveHistory('museum', {}, push);

  document.body.classList.remove('welcome-active');

  app.innerHTML = `
    <main class="museum-layout">
      ${renderNavigation()}

      <div class="museum-main">

        <div id="gestureGuideSlot"></div>

        <div class="museum-content" id="museumContent">
          ${renderHome()}
        </div>

      </div>
    </main>

    ${renderFossil()}
  `;
}

function showOverview(push = true) {
  currentScreen = 'museum';

  saveHistory('overview', {}, push);

  const museumContent = document.querySelector('#museumContent');

  if (!museumContent) return;

  museumContent.innerHTML = renderHome();

  updateActiveMenu('home');
}

function showPeriod(periodId, push = true) {
  currentScreen = periodId;

  selectedDinosaurIndex = 0;

  saveHistory('period', { periodId }, push);

  const museumContent = document.querySelector('#museumContent');

  if (!museumContent) return;

  museumContent.innerHTML = renderPeriod(periodId);

  updateActiveMenu(periodId);
}

function showDinosaur(dinosaurId, push = true) {
  const dinosaur = dinosaurs[dinosaurId];

  if (!dinosaur) return;

  currentScreen = dinosaurId;

  saveHistory('dinosaur', { dinosaurId }, push);

  document.querySelector('#museumContent').innerHTML =
    renderDinosaur(dinosaurId);

  initializeDinosaurViewers(dinosaurId);

  updateActiveMenu(dinosaur.period);
}

function updateActiveMenu(periodId) {
  document.querySelectorAll('.menu-item').forEach(item => {
    item.classList.toggle(
      'active',
      item.dataset.period === periodId
    );
  });
}

// Reage aos botões Voltar e Avançar do navegador.
window.addEventListener('popstate', (event) => {
  const state = event.state;

  // Ignora entradas que não pertencem ao DinoVerse.
  if (!state?.dinoVerse) return;

  switch (state.view) {
    case 'welcome':
      showWelcome(false);
      break;

    case 'museum':
      showMuseum(false);
      break;

    case 'overview':
      if (!document.querySelector('#museumContent')) {
        showMuseum(false);
      }
      showOverview(false);
      break;

    case 'period':
      if (!document.querySelector('#museumContent')) {
        showMuseum(false);
      }
      showPeriod(state.periodId, false);
      break;

    case 'dinosaur':
      if (!document.querySelector('#museumContent')) {
        showMuseum(false);
      }
      showDinosaur(state.dinosaurId, false);
      break;

    default:
      showWelcome(false);
  }
});

app.addEventListener('click', (event) => {

  if (event.target.closest('#enterMuseum')) {
    showMuseum();
    return;
  }

  if (event.target.closest('#homeLogo')) {
    showWelcome();
    return;
  }

  const dinosaurButton = event.target.closest('[data-dinosaur]');

  if (dinosaurButton) {
    showDinosaur(dinosaurButton.dataset.dinosaur);
    return;
  }

  const backButton = event.target.closest('[data-back-period]');

  if (backButton) {
    showPeriod(backButton.dataset.backPeriod);
    return;
  }

  const periodButton = event.target.closest('[data-period]');

  if (periodButton) {
    const periodId = periodButton.dataset.period;

    if (periodId === 'home') {
      showOverview();
    } else {
      showPeriod(periodId);
    }
  }
});

// Inicializa o histórico na tela de boas-vindas.
showWelcome(false);

initializeGestures({
  getScreen: () => currentScreen,

  getGuideContainer: () => {
    return document.querySelector('#gestureGuideSlot');
  },

  onOpenPalm: () => {
    if (currentScreen === 'welcome') {
      showMuseum();
    } else if (currentScreen !== 'museum') {
      showOverview();
    }
  },

  onFingerCount: (count) => {
    const periods = {
      1: 'triassico',
      2: 'jurassico',
      3: 'cretaceo'
    };

    const selectedPeriod = periods[count];

    if (selectedPeriod) {
      showPeriod(selectedPeriod);
    }
  },

  onSwipe: (movement) => {
    const cards = document.querySelectorAll('.dinosaur-card');

    if (!cards.length) return;

    if (movement > 0) {
      selectedDinosaurIndex--;
    } else {
      selectedDinosaurIndex++;
    }

    selectedDinosaurIndex = Math.max(
      0,
      Math.min(selectedDinosaurIndex, cards.length - 1)
    );

    selectDinosaurCard(selectedDinosaurIndex);
  },

  onConfirmSelection: () => {
    const dinosaurId = getSelectedDinosaurId();

    if (dinosaurId) {
      showDinosaur(dinosaurId);
    }
  },

  onModelRotate: (horizontal, vertical) => {
    rotateGestureModels(horizontal, vertical);
  },

  onModelZoom: (direction) => {
    zoomGestureModels(direction);
  },

  onToggleFossil: () => {
    toggleFossil();
  }
});
