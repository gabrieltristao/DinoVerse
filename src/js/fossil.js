
let conversationHistory = [];

function renderOrb() {
  return `
    <span class="fossil-orb-rings" aria-hidden="true">
      <span></span>
      <span></span>
    </span>

    <span class="fossil-orb-core" aria-hidden="true">
      <span class="fossil-orb-symbol">
        <span class="knowledge-node knowledge-node-top"></span>
        <span class="knowledge-node knowledge-node-left"></span>
        <span class="knowledge-node knowledge-node-right"></span>
        <span class="knowledge-node knowledge-node-center"></span>
      </span>

      <span class="fossil-orb-processing">
        <span></span>
        <span></span>
        <span></span>
      </span>

      <span class="fossil-orb-writing">
        <span></span>
        <span></span>
        <span></span>
      </span>
    </span>
  `;
}

export function renderFossil() {
  return `
    <div class="fossil-widget">
      <button class="fossil-toggle" id="fossilToggle" aria-label="Abrir assistente FOSSIL">
        <span class="fossil-orb" id="fossilOrb" data-state="neutral">
          ${renderOrb()}
        </span>

        <span class="fossil-toggle-label">
          <strong>FOSSIL</strong>
          <small>Assistente virtual</small>
        </span>
      </button>

      <section class="fossil-chat" id="fossilChat" hidden>
        <header class="fossil-chat-header">
          <div class="fossil-header-identity">
            <span class="fossil-orb fossil-orb-small" id="fossilHeaderOrb" data-state="neutral">
              ${renderOrb()}
            </span>

            <div>
              <strong>FOSSIL</strong>
              <small>Assistente do DinoVerse</small>
            </div>
          </div>

          <button class="fossil-close" id="fossilClose" aria-label="Fechar conversa">×</button>
        </header>

        <div class="fossil-messages" id="fossilMessages">
          <div class="fossil-message fossil-message-assistant">
            <span class="fossil-message-name">FOSSIL</span>
            <p>Olá! Sou a FOSSIL, sua assistente no DinoVerse. O que gostaria de descobrir sobre os dinossauros?</p>
          </div>
        </div>

        <form class="fossil-input-area" id="fossilForm">
          <input
            type="text"
            id="fossilInput"
            placeholder="Pergunte sobre os dinossauros..."
            autocomplete="off"
            aria-label="Digite sua pergunta"
          />

          <button
            type="button"
            id="fossilMic"
            class="fossil-mic"
            aria-label="Falar com a FOSSIL"
            title="Falar com a FOSSIL"
          >
            🎙️
          </button>

          <button type="submit" id="fossilSend">Enviar</button>
        </form>

        <div class="fossil-chat-footer">
          <span>Conhecimento pré-histórico ao seu alcance</span>
        </div>
      </section>
    </div>
  `;
}

// Abre ou fecha o assistente.
export function toggleFossil() {
  const chat = document.querySelector('#fossilChat');

  if (!chat) return;

  chat.hidden = !chat.hidden;

  if (!chat.hidden) {
    document.querySelector('#fossilInput')?.focus();
  }
}

// Altera a aparência da esfera de acordo com o estado da FOSSIL.
function setFossilState(state) {
  const orb = document.querySelector('#fossilOrb');
  const headerOrb = document.querySelector('#fossilHeaderOrb');

  if (orb) orb.dataset.state = state;
  if (headerOrb) headerOrb.dataset.state = state;
}

function formatMessage(text) {
  const escapeHTML = (value) =>
    value.replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]);

  const inline = (value) => escapeHTML(value)
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code>$1</code>');

  const lines = text.split('\n');
  let html = '';
  let inList = false;

  for (const line of lines) {
    const trimmed = line.trim();

    if (!trimmed || /^---+$/.test(trimmed)) {
      if (inList) {
        html += '</ul>';
        inList = false;
      }

      continue;
    }

    if (trimmed.startsWith('#')) {
      if (inList) {
        html += '</ul>';
        inList = false;
      }

      const heading = trimmed.replace(/^#+\s*/, '');
      html += `<h4>${inline(heading)}</h4>`;
      continue;
    }

    if (/^[-*]\s/.test(trimmed)) {
      if (!inList) {
        html += '<ul>';
        inList = true;
      }

      html += `<li>${inline(trimmed.replace(/^[-*]\s/, ''))}</li>`;
      continue;
    }

    if (inList) {
      html += '</ul>';
      inList = false;
    }

    html += `<p>${inline(trimmed)}</p>`;
  }

  if (inList) html += '</ul>';

  return html;
}

function addMessage(content, sender) {
  const messages = document.querySelector('#fossilMessages');

  if (!messages) return;

  const message = document.createElement('div');

  message.className = sender === 'user'
    ? 'fossil-message fossil-message-user'
    : 'fossil-message fossil-message-assistant';

  const name = document.createElement('span');
  name.className = 'fossil-message-name';
  name.textContent = sender === 'user' ? 'VOCÊ' : 'FOSSIL';

  const paragraph = document.createElement('div');
  paragraph.className = 'fossil-message-content';

  if (sender === 'assistant') {
    paragraph.innerHTML = formatMessage(content);
  } else {
    paragraph.textContent = content;
  }

  message.append(name, paragraph);
  messages.appendChild(message);
  messages.scrollTop = messages.scrollHeight;
}

export function initializeFossil(app) {
  if (app.dataset.fossilInitialized) return;

  app.dataset.fossilInitialized = 'true';

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  let recognition = null;

  app.addEventListener('click', (event) => {
    if (!event.target.closest('#fossilMic')) return;

    if (!SpeechRecognition) {
      alert('Seu navegador não oferece suporte ao reconhecimento de voz. Tente usar o Google Chrome ou Microsoft Edge.');
      return;
    }

    if (recognition) {
      recognition.stop();
      recognition = null;
      return;
    }

    recognition = new SpeechRecognition();
    recognition.lang = 'pt-BR';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    const micButton = document.querySelector('#fossilMic');
    const input = document.querySelector('#fossilInput');

    recognition.onstart = () => {
      micButton.textContent = '🔴';
      micButton.title = 'Parar gravação';
      input.placeholder = 'Estou ouvindo...';
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      input.value = transcript;
      input.focus();
    };

    recognition.onerror = (event) => {
      console.error('Erro no reconhecimento de voz:', event.error);

      if (event.error === 'not-allowed') {
        alert('Permita o acesso ao microfone nas configurações do navegador.');
      }
    };

    recognition.onend = () => {
      micButton.textContent = '🎙️';
      micButton.title = 'Falar com a FOSSIL';
      input.placeholder = 'Pergunte sobre os dinossauros...';
      recognition = null;
    };

    try {
      recognition.start();
    } catch (error) {
      console.error('Não foi possível iniciar o microfone:', error);
      recognition = null;
    }
  });

  app.addEventListener('click', (event) => {
    if (event.target.closest('#fossilToggle')) {
      toggleFossil();
    }

    if (event.target.closest('#fossilClose')) {
      const chat = document.querySelector('#fossilChat');

      if (chat) chat.hidden = true;
    }
  });

  app.addEventListener('submit', async (event) => {
    if (event.target.id !== 'fossilForm') return;

    event.preventDefault();

    const input = document.querySelector('#fossilInput');
    const sendButton = document.querySelector('#fossilSend');
    const question = input.value.trim();

    if (!question) return;

    addMessage(question, 'user');

    conversationHistory.push({
      role: 'user',
      content: question
    });

    input.value = '';
    input.disabled = true;
    sendButton.disabled = true;

    setFossilState('processing');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: conversationHistory
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao conversar com a FOSSIL.');
      }

      setFossilState('writing');

      addMessage(data.reply, 'assistant');

      conversationHistory.push({
        role: 'assistant',
        content: data.reply
      });

    } catch (error) {
      console.error(error);

      addMessage(
        'Desculpe, não consegui responder agora. Verifique se o servidor está funcionando e tente novamente.',
        'assistant'
      );

      conversationHistory.pop();

    } finally {
      setFossilState('neutral');
      input.disabled = false;
      sendButton.disabled = false;
      input.focus();
    }
  });
}
