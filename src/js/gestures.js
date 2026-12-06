
import {
  FilesetResolver,
  GestureRecognizer
} from '@mediapipe/tasks-vision';

let gestureRecognizer = null;
let cameraStream = null;
let animationFrame = null;
let video = null;

let gestureSince = 0;
let lastActionAt = 0;
let lastGesture = null;
let displayedGesture = null;

let swipeStartX = null;
let swipeStartY = null;
let swipeStartAt = 0;
let lastSwipeAt = 0;
let lastVerticalScrollAt = 0;

let pinchStartDistance = null;
let lastGuideScreen = null;

const WASM_URL =
  'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm';

const MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task';

const GESTURE_STABILITY = 500;
const ACTION_COOLDOWN = 1800;

export function initializeGestures({
  getScreen,
  getGuideContainer,
  onOpenPalm,
  onFingerCount,
  onSwipe,
  onConfirmSelection,
  onModelRotate,
  onModelZoom,
  onToggleFossil
}) {
  const panel = document.createElement('div');
  panel.id = 'gesturePanel';

  panel.innerHTML = `
    <button id="gestureToggle" type="button">
      ✋ Ativar gestos
    </button>

    <div id="gestureCamera" hidden>
      <video id="gestureVideo" autoplay playsinline muted></video>
      <p id="gestureStatus">Aguardando câmera...</p>
    </div>
  `;

  document.body.appendChild(panel);

  const guide = document.createElement('aside');
  guide.id = 'gestureGuide';
  guide.hidden = true;

  video = panel.querySelector('#gestureVideo');

  panel.querySelector('#gestureToggle').addEventListener('click', async () => {
    if (cameraStream) {
      stopCamera();
      return;
    }

    await startCamera();
  });

  function mountGestureGuide() {
    const container = getGuideContainer?.();

    if (!container) return;

    if (guide.parentElement !== container) {
      container.appendChild(guide);
    }
  }

  function renderGestureGuide(screen) {
    const guides = {
      welcome: {
        title: 'Tela inicial',
        subtitle: 'Navegue pela apresentação',
        gestures: [
          ['↕️', 'Mover a mão verticalmente', 'Rolar a tela para cima e para baixo'],
          ['✋', 'Palma aberta', 'Entrar no museu']
        ]
      },

      museum: {
        title: 'Visão geral',
        subtitle: 'Escolha uma era para explorar',
        gestures: [
          ['↕️', 'Mover a mão verticalmente', 'Rolar a tela para cima e para baixo'],
          ['☝️', '1 dedo', 'Abrir o Triássico'],
          ['✌️', '2 dedos', 'Abrir o Jurássico'],
          ['🤟', '3 dedos', 'Abrir o Cretáceo'],
          ['👍', 'Joinha', 'Abrir ou fechar a FOSSIL']
        ]
      },

      period: {
        title: 'Seleção de dinossauros',
        subtitle: 'Explore as fichas disponíveis',
        tip: 'Mantenha a mão deitada, com a palma voltada para baixo, ao movimentá-la. Assim, você evita que a palma aberta seja reconhecida por acidente.',
        gestures: [
          ['↔️', 'Mover a mão horizontalmente', 'Percorrer as fichas'],
          ['✊', 'Punho fechado', 'Selecionar a ficha destacada'],
          ['✋', 'Palma aberta', 'Voltar à visão geral'],
          ['👍', 'Joinha', 'Abrir ou fechar a FOSSIL']
        ]
      },

      dinosaur: {
        title: 'Ficha do dinossauro',
        subtitle: 'Explore o modelo e as informações',
        tip: 'Para girar o modelo, mantenha a mão deitada, com a palma voltada para baixo. Isso evita acionar a palma aberta sem querer.',
        gestures: [
          ['↔️', 'Mover a mão horizontalmente', 'Girar o modelo para os lados'],
          ['↕️', 'Mover a mão verticalmente', 'Girar o modelo para cima e para baixo'],
          ['🤏', 'Pinça', 'Aproximar ou afastar o modelo'],
          ['✋', 'Palma aberta', 'Voltar à visão geral'],
          ['👍', 'Joinha', 'Abrir ou fechar a FOSSIL']
        ]
      }
    };

    let currentGuide;

    if (screen === 'welcome') {
      currentGuide = guides.welcome;
    } else if (screen === 'museum') {
      currentGuide = guides.museum;
    } else if (isPeriodScreen(screen)) {
      currentGuide = guides.period;
    } else {
      currentGuide = guides.dinosaur;
    }

    guide.innerHTML = `
      <div class="gesture-guide-header">
        <div>
          <span class="gesture-guide-label">NAVEGAÇÃO MULTIMODAL</span>
          <h3>${currentGuide.title}</h3>
          <p>${currentGuide.subtitle}</p>
        </div>

        <span class="gesture-guide-icon">✋</span>
      </div>

      ${currentGuide.tip ? `
        <div class="gesture-guide-tip">
          <span>💡</span>
          <span>${currentGuide.tip}</span>
        </div>
      ` : ''}

      <div class="gesture-guide-list">
        ${currentGuide.gestures.map(([icon, name, description]) => `
          <div class="gesture-guide-item">
            <span class="gesture-guide-symbol">${icon}</span>

            <div class="gesture-guide-description">
              <strong>${name}</strong>
              <span>${description}</span>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function updateGestureGuide() {
    if (!cameraStream) {
      guide.hidden = true;
      return;
    }

    mountGestureGuide();

    guide.hidden = false;

    const screen = getScreen();

    if (screen !== lastGuideScreen) {
      lastGuideScreen = screen;
      renderGestureGuide(screen);
    }
  }

  async function startCamera() {
    const button = panel.querySelector('#gestureToggle');
    const cameraBox = panel.querySelector('#gestureCamera');
    const status = panel.querySelector('#gestureStatus');

    try {
      button.disabled = true;
      status.textContent = 'Preparando reconhecimento...';

      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Câmera indisponível neste navegador.');
      }

      if (!gestureRecognizer) {
        const vision = await FilesetResolver.forVisionTasks(WASM_URL);

        gestureRecognizer = await GestureRecognizer.createFromOptions(
          vision,
          {
            baseOptions: {
              modelAssetPath: MODEL_URL,
              delegate: 'GPU'
            },
            runningMode: 'VIDEO',
            numHands: 1,
            cannedGesturesClassifierOptions: {
              scoreThreshold: 0.65
            }
          }
        );
      }

      cameraStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: 640,
          height: 480
        },
        audio: false
      });

      video.srcObject = cameraStream;
      await video.play();

      cameraBox.hidden = false;
      button.textContent = '✋ Desativar gestos';
      status.textContent = 'Mostre sua mão para a câmera';

      lastGuideScreen = null;
      updateGestureGuide();

      resetRecognition();
      detectGestures();

    } catch (error) {
      console.error('Erro ao iniciar os gestos:', error);

      status.textContent =
        'Não foi possível iniciar o reconhecimento. Verifique a câmera.';

      stopCamera();
      cameraBox.hidden = false;

    } finally {
      button.disabled = false;
    }
  }

  function resetRecognition() {
    gestureSince = 0;
    lastGesture = null;
    displayedGesture = null;

    swipeStartX = null;
    swipeStartY = null;
    swipeStartAt = 0;

    pinchStartDistance = null;
  }

  function stopCamera() {
    if (animationFrame) {
      cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }

    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      cameraStream = null;
    }

    if (video) {
      video.srcObject = null;
    }

    panel.querySelector('#gestureCamera').hidden = true;
    panel.querySelector('#gestureToggle').textContent = '✋ Ativar gestos';

    guide.hidden = true;
    lastGuideScreen = null;

    resetRecognition();
  }

  function detectGestures() {
    if (!cameraStream || !gestureRecognizer) return;

    updateGestureGuide();

    if (video.readyState >= 2) {
      const result = gestureRecognizer.recognizeForVideo(
        video,
        performance.now()
      );

      if (result.landmarks.length > 0) {
        recognizeHand(result);
      } else {
        resetRecognition();

        panel.querySelector('#gestureStatus').textContent =
          'Mostre sua mão para a câmera';
      }
    }

    animationFrame = requestAnimationFrame(detectGestures);
  }

  function countRaisedFingers(points) {
    const fingers = [
      points[8].y < points[6].y - 0.025,
      points[12].y < points[10].y - 0.025,
      points[16].y < points[14].y - 0.025,
      points[20].y < points[18].y - 0.025
    ];

    return fingers.filter(Boolean).length;
  }

  function isPeriodScreen(screen) {
    return [
      'triassico',
      'jurassico',
      'cretaceo'
    ].includes(screen);
  }

  function isModelScreen(screen) {
    return (
      screen !== 'welcome' &&
      screen !== 'museum' &&
      !isPeriodScreen(screen)
    );
  }

  function updateHandMovement(points, screen, now) {
    const palmX = (
      points[0].x +
      points[5].x +
      points[9].x +
      points[13].x +
      points[17].x
    ) / 5;

    const palmY = (
      points[0].y +
      points[5].y +
      points[9].y +
      points[13].y +
      points[17].y
    ) / 5;

    if (swipeStartX === null || swipeStartY === null) {
      swipeStartX = palmX;
      swipeStartY = palmY;
      swipeStartAt = now;
      return;
    }

    const elapsed = now - swipeStartAt;

    const movementX = palmX - swipeStartX;
    const movementY = palmY - swipeStartY;

    if (elapsed > 700) {
      swipeStartX = palmX;
      swipeStartY = palmY;
      swipeStartAt = now;
      return;
    }

    if (isModelScreen(screen)) {
      if (
        Math.abs(movementX) >= 0.045 ||
        Math.abs(movementY) >= 0.045
      ) {
        onModelRotate?.(
          movementX * 2,
          movementY * 2
        );

        swipeStartX = palmX;
        swipeStartY = palmY;
        swipeStartAt = now;
      }

      return;
    }

    if (
      isPeriodScreen(screen) &&
      Math.abs(movementX) >= 0.20 &&
      Math.abs(movementX) > Math.abs(movementY) * 1.25
    ) {
      if (now - lastSwipeAt >= 1000) {
        lastSwipeAt = now;
        onSwipe?.(movementX);
      }

      swipeStartX = palmX;
      swipeStartY = palmY;
      swipeStartAt = now;
      return;
    }

    if (
      Math.abs(movementY) >= 0.16 &&
      Math.abs(movementY) > Math.abs(movementX) * 1.25
    ) {
      const canScroll =
        document.documentElement.scrollHeight >
        window.innerHeight + 10;

      if (
        canScroll &&
        now - lastVerticalScrollAt >= 650
      ) {
        lastVerticalScrollAt = now;

        window.scrollBy({
          top: movementY < 0 ? 260 : -260,
          behavior: 'smooth'
        });
      }

      swipeStartX = palmX;
      swipeStartY = palmY;
      swipeStartAt = now;
    }
  }

  function updatePinchZoom(points, screen) {
    if (!isModelScreen(screen)) {
      pinchStartDistance = null;
      return;
    }

    const thumb = points[4];
    const index = points[8];

    const distance = Math.hypot(
      thumb.x - index.x,
      thumb.y - index.y
    );

    if (pinchStartDistance === null) {
      pinchStartDistance = distance;
      return;
    }

    const difference = distance - pinchStartDistance;

    if (Math.abs(difference) >= 0.025) {
      onModelZoom?.(difference * 12);
      pinchStartDistance = distance;
    }
  }

  function recognizeHand(result) {
    const status = panel.querySelector('#gestureStatus');

    const points = result.landmarks[0];

    const category =
      result.gestures?.[0]?.[0]?.categoryName || 'None';

    const confidence =
      result.gestures?.[0]?.[0]?.score || 0;

    const fingerCount = countRaisedFingers(points);

    const now = performance.now();
    const screen = getScreen();

    updateHandMovement(points, screen, now);
    updatePinchZoom(points, screen);

    let gesture = null;
    let message = 'Mantenha a mão visível';

    if (category === 'Thumb_Up' && confidence >= 0.65) {
      gesture = 'thumb-up';
      message = '👍 Polegar para cima: FOSSIL';

    } else if (category === 'Open_Palm' && confidence >= 0.65) {
      gesture = 'open-palm';
      message = 'Palma aberta';

    } else if (category === 'Closed_Fist' && confidence >= 0.65) {
      gesture = 'closed-fist';
      message = 'Punho fechado: abrir dinossauro';

    } else if (
      fingerCount >= 1 &&
      fingerCount <= 3 &&
      category !== 'Closed_Fist'
    ) {
      gesture = `fingers-${fingerCount}`;
      message = `${fingerCount} dedo(s) levantado(s)`;
    }

    if (gesture !== lastGesture) {
      lastGesture = gesture;
      gestureSince = now;
      return;
    }

    if (now - gestureSince < GESTURE_STABILITY) {
      return;
    }

    if (displayedGesture !== gesture) {
      displayedGesture = gesture;
      status.textContent = message;
    }

    if (!gesture) return;

    if (gesture === 'thumb-up') {
      if (
        screen !== 'welcome' &&
        now - lastActionAt >= ACTION_COOLDOWN
      ) {
        lastActionAt = now;
        onToggleFossil?.();
        gestureSince = now;
      }

      return;
    }

    if (gesture === 'open-palm') {
      if (
        screen === 'welcome' ||
        (
          screen !== 'museum' &&
          now - lastActionAt >= ACTION_COOLDOWN
        )
      ) {
        lastActionAt = now;
        onOpenPalm?.();
        gestureSince = now;
      }

      return;
    }

    if (
      gesture === 'closed-fist' &&
      isPeriodScreen(screen)
    ) {
      if (now - lastActionAt >= ACTION_COOLDOWN) {
        lastActionAt = now;
        onConfirmSelection?.();
        gestureSince = now;
      }

      return;
    }

    if (screen === 'museum' && gesture.startsWith('fingers-')) {
      if (now - lastActionAt >= ACTION_COOLDOWN) {
        lastActionAt = now;
        onFingerCount?.(fingerCount);
        gestureSince = now;
      }
    }
  }
}
