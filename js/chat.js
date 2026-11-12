/* chat.js — Lógica principal del chatbot Lux-Bot */

/* =============================================
   DOM REFERENCES
   ============================================= */
const chatMessages = document.getElementById('chat-messages');
const userInput    = document.getElementById('user-input');
const sendBtn      = document.getElementById('send-btn');

/* =============================================
   HORA ACTUAL FORMATEADA
   ============================================= */
function getTime() {
  return new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
}

// Inicializa el tiempo del mensaje de bienvenida
const welcomeTimeEl = document.getElementById('welcome-time');
if (welcomeTimeEl) welcomeTimeEl.textContent = getTime();

/* =============================================
   CREAR MENSAJE
   ============================================= */
/**
 * @param {string} text      — texto del mensaje (puede tener **negrita** y *cursiva*)
 * @param {'bot'|'user'} role
 */
function createMessage(text, role) {
  const wrapper = document.createElement('div');
  wrapper.classList.add('message', role === 'bot' ? 'bot-message' : 'user-message');

  /* --- Avatar --- */
  const avatarContainer = document.createElement('div');
  avatarContainer.classList.add('avatar-container');

  const img = document.createElement('img');
  img.alt = role === 'bot' ? 'Lux' : 'Invocador';
  img.classList.add('avatar', role === 'bot' ? 'bot-avatar' : 'user-avatar');

  // Imágenes: ajusta los nombres según los archivos que añadas en /assets/
  img.src = role === 'bot'
    ? 'assets/lux-avatar.png'   // Imagen del chatbot Lux en el chat
    : 'assets/poro-avatar.png'; // Imagen del usuario (Poro)

  const glow = document.createElement('div');
  glow.classList.add('avatar-glow');

  avatarContainer.appendChild(img);
  avatarContainer.appendChild(glow);

  /* --- Orbe flotante bajo el avatar --- */
  const orb = document.createElement('div');
  orb.classList.add('floating-orb');
  avatarContainer.appendChild(orb);

  /* --- Burbuja --- */
  const bubble = document.createElement('div');
  bubble.classList.add('message-bubble', role === 'bot' ? 'bot-bubble' : 'user-bubble');

  const header = document.createElement('div');
  header.classList.add('bubble-header');

  const nameSpan = document.createElement('span');
  nameSpan.classList.add('sender-name');
  nameSpan.textContent = role === 'bot' ? 'Lux' : 'Invocador';

  const timeSpan = document.createElement('span');
  timeSpan.classList.add('msg-time');
  timeSpan.textContent = getTime();

  header.appendChild(nameSpan);
  header.appendChild(timeSpan);

  const p = document.createElement('p');
  p.innerHTML = formatText(text);

  const shine = document.createElement('div');
  shine.classList.add('bubble-shine');

  bubble.appendChild(header);
  bubble.appendChild(p);
  bubble.appendChild(shine);

  /* --- Ensambla --- */
  wrapper.appendChild(avatarContainer);
  wrapper.appendChild(bubble);

  return wrapper;
}

/* =============================================
   TYPING INDICATOR
   ============================================= */
function showTyping() {
  // messages rotated while waiting
  const tmpl = document.getElementById('typing-template');
  const clone = tmpl.content.cloneNode(true);
  const node  = clone.querySelector('.typing-indicator-wrapper');
  chatMessages.appendChild(clone);
  scrollToBottom();
  return document.getElementById('typing-msg');
}

function removeTyping() {
  const el = document.getElementById('typing-msg');
  if (el) el.remove();
}

/* =============================================
   SCROLL
   ============================================= */
function scrollToBottom() {
  chatMessages.scrollTo({ top: chatMessages.scrollHeight, behavior: 'smooth' });
}

/* =============================================
   FORMATO DE TEXTO (Markdown básico)
   **negrita** → <strong>  *cursiva* → <em>  `code` → <code>
   ============================================= */
function formatText(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g,     '<em>$1</em>')
    .replace(/`(.+?)`/g,       '<code>$1</code>')
    .replace(/\n/g,            '<br/>');
}

/* =============================================
   ENVIAR MENSAJE
   ============================================= */
async function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  const apiKey = window.LuxAPI.getSavedApiKey();
  if (!apiKey) { openApiModal(); return; }

  const userMsg = createMessage(text, 'user');
  chatMessages.appendChild(userMsg);
  scrollToBottom();

  userInput.value = '';
  userInput.style.height = 'auto';
  sendBtn.disabled = true;
  showTyping();

  // Intenta hasta 3 veces con espera en caso de rate limit (429)
  let lastError = null;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const botText = await window.LuxAPI.callGeminiAPI(text, apiKey);
      removeTyping();
      chatMessages.appendChild(createMessage(botText, 'bot'));
      scrollToBottom();
      sendBtn.disabled = false;
      userInput.focus();
      return;
    } catch (err) {
      lastError = err;
      if (err.message.includes('429') && attempt < 3) {
        await new Promise(r => setTimeout(r, 4000 * attempt));
        continue;
      }
      break;
    }
  }

  removeTyping();
  let errorText;
  if (lastError.message === 'API_KEY_MISSING') {
    errorText = 'No has configurado tu API key. Haz clic en **API KEY** arriba a la derecha.';
  } else if (lastError.message === 'API_KEY_INVALID' || lastError.message.includes('401')) {
    errorText = 'La API key es invalida. Ve a **API KEY** y verifica que la copiaste bien desde **console.groq.com**.';
  } else if (lastError.message.includes('429')) {
    errorText = 'El servidor esta ocupado. Espera unos segundos y vuelve a intentarlo.';
  } else {
    errorText = `Error: *${lastError.message}*. Verifica tu conexion a internet.`;
  }

  const errMsg = createMessage(errorText, 'bot');
  errMsg.querySelector('.message-bubble').classList.add('error-bubble');
  chatMessages.appendChild(errMsg);
  scrollToBottom();
  sendBtn.disabled = false;
  userInput.focus();
}


/* =============================================
   AUTO-RESIZE DEL TEXTAREA
   ============================================= */
userInput.addEventListener('input', function () {
  this.style.height = 'auto';
  this.style.height = Math.min(this.scrollHeight, 120) + 'px';
});

/* =============================================
   EVENTOS DE ENVÍO
   ============================================= */
sendBtn.addEventListener('click', sendMessage);

userInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

/* =============================================
   MODAL DE CONFIGURACIÓN DE API
   ============================================= */
// Crea el botón de configuración y el modal dinámicamente
function buildApiUI() {
  // Botón flotante
  const cfgBtn = document.createElement('button');
  cfgBtn.classList.add('api-config-btn');
  cfgBtn.textContent = '⚙ API KEY';
  cfgBtn.addEventListener('click', openApiModal);
  document.body.appendChild(cfgBtn);

  // Modal overlay
  const overlay = document.createElement('div');
  overlay.classList.add('api-modal-overlay');
  overlay.id = 'api-modal-overlay';

  overlay.innerHTML = `
    <div class="api-modal">
      <h2>✦ Configurar API de IA ✦</h2>
      <p>
        Lux-Bot usa <strong>Google Gemini 1.5 Flash</strong>, que es <strong>completamente gratuito</strong>.<br/>
        Consigue tu API key en:
        <a href="https://aistudio.google.com/app/apikey" target="_blank">aistudio.google.com/app/apikey</a>
        <br/><br/>
        Pasos: 1) Inicia sesión con Google → 2) Clic en <em>"Create API Key"</em> → 3) Copia y pega abajo.
      </p>
      <label for="api-key-input">TU API KEY DE GEMINI:</label>
      <input
        type="password"
        id="api-key-input"
        placeholder="AIzaSy..."
        autocomplete="off"
        spellcheck="false"
      />
      <p style="font-size:0.75rem; margin-top:-8px; margin-bottom:16px;">
        🔒 La key se guarda solo en tu navegador (localStorage). Nunca se envía a ningún servidor.
      </p>
      <div class="modal-btns">
        <button class="btn-cancel" id="modal-cancel-btn">Cancelar</button>
        <button class="btn-save"   id="modal-save-btn">✦ Guardar y Conectar</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  // Cerrar al hacer clic fuera del modal
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeApiModal();
  });

  document.getElementById('modal-cancel-btn').addEventListener('click', closeApiModal);
  document.getElementById('modal-save-btn').addEventListener('click', () => {
    const key = document.getElementById('api-key-input').value.trim();
    if (!key) return alert('Por favor ingresa tu API key.');
    window.LuxAPI.saveApiKey(key);
    closeApiModal();
    // Mensaje de confirmación
    const confirmMsg = createMessage(
      '✅ ¡API Key guardada! Ya estoy conectada a la IA. ¡Pregúntame lo que quieras sobre **League of Legends**! ✨',
      'bot'
    );
    chatMessages.appendChild(confirmMsg);
    scrollToBottom();
  });
}

function openApiModal() {
  const overlay = document.getElementById('api-modal-overlay');
  overlay.classList.add('open');
  // Pre-carga la key guardada si existe
  const saved = window.LuxAPI.getSavedApiKey();
  const input = document.getElementById('api-key-input');
  if (saved && input) input.value = saved;
}

function closeApiModal() {
  document.getElementById('api-modal-overlay').classList.remove('open');
}

// Inicializa la UI del modal
buildApiUI();

/* =============================================
   FOCO INICIAL
   ============================================= */
userInput.focus();
