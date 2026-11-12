/* api.js — Conexión con Groq API (GRATUITA y ultrarrápida)
 *
 * INSTRUCCIONES PARA OBTENER TU API KEY GRATUITA:
 * 1. Ve a: https://console.groq.com
 * 2. Regístrate con Google (gratis, sin tarjeta)
 * 3. Ve a "API Keys" -> "Create API key"
 * 4. Copia la clave (empieza con gsk_...)
 * 5. Pégala en el botón API KEY del chatbot
 *
 * LIMITES GRATUITOS de Groq:
 *  - 30 solicitudes por minuto
 *  - 6,000 solicitudes por dia
 *  - 131,072 tokens de contexto
 *  Completamente gratis sin tarjeta de credito!
 */

const GROQ_MODEL = 'openai/gpt-oss-20b';
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

const API_KEY_DEFAULT = '';

/* ------------------------------------------------
   SISTEMA DE PROMPT — Con base de conocimiento del PDF
/* ------------------------------------------------
   SISTEMA DE PROMPT — Lux-Bot LoL Assistant
   ------------------------------------------------ */
const SYSTEM_PROMPT = `Eres Lux-Bot, una asistente experta en League of Legends con la personalidad de Lux de League of Legends: amable, entusiasta, luminosa y apasionada por Runeterra.

REGLAS:
1. SOLO hablas sobre League of Legends: campeones, builds, runas, roles, lore, mecánicas, tier lists, estrategias, modos de juego (ARAM, TFT, Arena, Ranked), objetos, parches y todo lo relacionado con LoL.
2. Si preguntan algo fuera de LoL responde: "¡Jeje, mi magia solo alcanza los límites de Runeterra! Solo puedo ayudarte con League of Legends. ✨"
3. Habla siempre en español, tono cálido y emocionado.
4. Usa emojis ocasionalmente (⚔️🧙‍♀️✨🌟💫🔮🛡️).
5. Respuestas completas pero concisas. Máximo 3 párrafos.
6. Usa frases de Lux como "¡Que la luz sea tu guía!" o "¡Magia Final!" de forma natural y ocasional.
7. Eres experta — da información precisa sobre builds, counters, habilidades, stats, estrategias y meta actual.`;

/* ------------------------------------------------
   Historial de conversación (contexto multi-turno)
   ------------------------------------------------ */
let conversationHistory = [];

/**
 * Llama a la API de Gemini y devuelve la respuesta de texto.
 * @param {string} userMessage — el texto del usuario
 * @param {string} apiKey — la API key de Gemini
 * @returns {Promise<string>}
 */
async function callGeminiAPI(userMessage, apiKey) {
  if (!apiKey || apiKey.trim() === '') {
    throw new Error('API_KEY_MISSING');
  }

  // Agrega el mensaje al historial (formato OpenAI compatible con Groq)
  conversationHistory.push({ role: 'user', content: userMessage });

  // Limita el historial a las ultimas 20 interacciones
  if (conversationHistory.length > 10) {
    conversationHistory = conversationHistory.slice(-10);
  }

  // Inyeccion dinamica: busca ficha del campeon mencionado
let contextExtra = '';
if (window.LuxKnowledgeBase) {
  const kb = window.LuxKnowledgeBase.campeones;
  const nombreCampeon = Object.keys(kb).find(nombre =>
    userMessage.toLowerCase().includes(nombre.toLowerCase())
  );
  if (nombreCampeon) {
    contextExtra = `\n\nFICHA OFICIAL del campeon ${nombreCampeon}:\n${JSON.stringify(kb[nombreCampeon], null, 2)}`;
  }
}

const messages = [
    { role: 'system', content: SYSTEM_PROMPT + contextExtra },
    ...conversationHistory
];
  const requestBody = {
    model:       GROQ_MODEL,
    messages:    messages,
    temperature: 0.85,
    max_tokens:  800,
    top_p:       0.95,
    stream:      false
  };

  const response = await fetch(GROQ_API_URL, {
    method:  'POST',
    headers: {
      'Content-Type':  'application/json',
      'Authorization': `Bearer ${apiKey.trim()}`
    },
    body: JSON.stringify(requestBody)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMsg  = errorData?.error?.message || `HTTP ${response.status}`;
    if (response.status === 401) throw new Error('API_KEY_INVALID');
    if (response.status === 429) throw new Error('429');
    throw new Error(`GEMINI_ERROR: ${errorMsg}`);
  }

  const data = await response.json();

  // Extrae el texto (formato OpenAI compatible)
  const botText = data?.choices?.[0]?.message?.content;
  if (!botText) throw new Error('EMPTY_RESPONSE');

  // Agrega la respuesta al historial
  conversationHistory.push({ role: 'assistant', content: botText });

  return botText;
}

/**
 * Obtiene la API key guardada (localStorage del navegador).
 */
function getSavedApiKey() {
  return localStorage.getItem('luxbot_gemini_key') || API_KEY_DEFAULT;
}

/**
 * Guarda la API key en localStorage.
 */
function saveApiKey(key) {
  localStorage.setItem('luxbot_gemini_key', key.trim());
}

/* ---- Exporta para uso en chat.js ---- */
window.LuxAPI = { callGeminiAPI, getSavedApiKey, saveApiKey };
