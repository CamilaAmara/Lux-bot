# ✦ LUX-BOT — League of Legends Chatbot ✦

## Estructura del proyecto

```
lux-bot/
├── index.html          ← Archivo principal
├── fondo.mp4           ← ⚠️ AÑADE AQUÍ TU VIDEO DE FONDO
├── css/
│   └── style.css       ← Estilos épicos LoL
├── js/
│   ├── particles.js    ← Partículas mágicas
│   ├── api.js          ← Conexión Google Gemini (GRATUITA)
│   └── chat.js         ← Lógica del chat
└── assets/             ← ⚠️ AÑADE AQUÍ LAS IMÁGENES (ver abajo)
    ├── lux-icon.png    ← Ícono de Lux en el header
    ├── lux-avatar.png  ← Avatar de Lux en los mensajes del bot
    └── poro-avatar.png ← Avatar del usuario (Poro)
```

---

## 🖼️ IMÁGENES QUE DEBES AÑADIR

Crea la carpeta `assets/` y añade estas 3 imágenes:

| Archivo | Qué buscar / descargar |
|---|---|
| `lux-icon.png` | **"Lux League of Legends circle icon"** — un icono circular del splash art o portrait de Lux. Tamaño recomendado: 100x100px |
| `lux-avatar.png` | **"Lux LoL splash art face square"** — el rostro de Lux, idealmente cuadrado. Tamaño: 100x100px |
| `poro-avatar.png` | **"Poro League of Legends cute icon"** — el Poro blanco y esponjoso del juego. Tamaño: 100x100px |

> Puedes descargar imágenes oficiales desde:
> - https://www.leagueoflegends.com/es-es/champions/lux/
> - https://wiki.leagueoflegends.com (busca "Lux" o "Poro")

---

## 🎬 VIDEO DE FONDO

Coloca tu archivo `fondo.mp4` en la raíz del proyecto (junto a `index.html`).

---

## 🤖 API DE IA — Google Gemini (GRATUITA)

1. Ve a: https://aistudio.google.com/app/apikey
2. Inicia sesión con tu cuenta de Google
3. Clic en **"Create API Key"**
4. Copia la key (empieza con `AIzaSy...`)
5. En el chatbot, haz clic en el botón **⚙ API KEY** (arriba a la derecha)
6. Pega tu key y clic en **"Guardar y Conectar"**

**Límites gratuitos de Gemini 1.5 Flash:**
- 15 requests/minuto
- 1,500 requests/día
- Sin tarjeta de crédito

---

## 🚀 Cómo abrir el proyecto

**Opción A (VSCode — Live Server):**
1. Abre la carpeta `lux-bot` en VSCode
2. Instala la extensión **"Live Server"**
3. Clic derecho en `index.html` → **"Open with Live Server"**

**Opción B (Python):**
```bash
cd lux-bot
python -m http.server 8080
# Abre http://localhost:8080
```

> ⚠️ NO abras `index.html` directamente como archivo (file://) porque el video de fondo y la API no funcionarán. Usa siempre un servidor local.

---

## 📄 PDF de conocimiento

Para que Lux-Bot use información de tu PDF sobre LoL, tienes dos opciones:

**Opción 1 (Recomendada — Gratis):**
Pasa el contenido del PDF como parte del system prompt en `js/api.js`.
Copia el texto del PDF y añádelo al final de `SYSTEM_PROMPT`.

**Opción 2 (Avanzada):**
Usa la API de Gemini Files para subir el PDF directamente.
Se puede implementar si lo necesitas.

---

Creado con ✨ magia y código por Lux-Bot
