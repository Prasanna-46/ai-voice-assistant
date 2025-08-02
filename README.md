# 🧠 AI Voice Assistant

Your very own offline-first voice assistant powered by Whisper WASM and OpenAI!

---

## 🎬 Demo

Watch the demo video: [AI\_Voice\_Assistant.mov](./AI_Voice_Assistant.mov)

---

## ✨ Features

* 🎤 Voice input using your microphone (MediaRecorder API)
* 🧠 Local speech-to-text using Whisper (with OpenAI Whisper API fallback)
* 💬 Natural language responses from OpenAI Chat Completion (gpt-3.5-turbo)
* 🔊 Offline speech synthesis via the Web Speech API
* ⚙️ Offline-ready after initial load (PWA enabled)

---

## 🔧 Tech Stack

* [Next.js](https://nextjs.org/) with TypeScript
* Web Workers for background STT and TTS
* Whisper WASM (or OpenAI Whisper API)
* OpenAI Chat Completion API
* Web Speech API (native TTS)
* TailwindCSS (optional styling framework)

---

## 🚀 Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/your-username/ai-voice-assistant.git
cd ai-voice-assistant

# 2. Install dependencies
npm install

# 3. Add your OpenAI API key
# Create .env.local file and add:
OPENAI_API_KEY=your_key_here

# 4. Run the app
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🗂️ Project Structure

```
public/
  whisper/         # WASM and Whisper model files
  tts/             # (Optional) local TTS models

pages/
  api/chat.ts        # Handles ChatGPT responses
  api/transcribe.ts  # (Optional) Whisper transcription endpoint
  index.tsx          # Main frontend UI
```

---

## 📈 Performance Goals

* ⏱️ Roundtrip (STT → GPT → TTS) under 1.2s on a strong connection
* 📴 Local caching for models (WASM + audio)
* 🪄 Seamless offline experience after first load

---

## 📩 Contact

Created by **Prasanna L.**
📧 [prasannal14.04@gmail.com](mailto:prasannal14.04@gmail.com)

---

> 🚧 This is a student project. Contributions are welcome!
