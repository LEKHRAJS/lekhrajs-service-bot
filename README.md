# Lekhrajs Service Bot

Lightweight web-based support chatbot with a login gate, file analysis, speech I/O, and exportable conversation history.

## Quick summary
A client-side chatbot UI that supports:
- Login page (simple client-side/dummy authentication).
- Multi-conversation support stored in localStorage.
- File upload + client-side text extraction (PDF via pdf.js, DOCX via mammoth.js, TXT).
- Image attachments (sent inline to the model), automatic analysis on upload.
- Speech-to-text (Web Speech API) and text-to-speech (SpeechSynthesis).
- Export conversations to PDF, search, share via WhatsApp link.
- Light/dark theme, responsive layout, FAQ quick-sends.

## Key pages / files
- login.html — Login page (dummy credentials in client). Redirects to new.html.
- new.html — Main chat UI and entire client application (single-file web app).
- (optional) server.js — Recommended backend proxy to keep API keys secret (not included by default).
- README.md — This file.

## Features
- Conversations: create, rename, delete, clear, and persist in localStorage.
- Messages: user and bot bubbles, code formatting, simple markdown rendering.
- File handling:
  - PDF text extraction (pdf.js)
  - DOCX extraction (mammoth.js)
  - Plain text files
  - Images attached as inline base64 for model consumption
- Speech:
  - STT: hold/click mic to transcribe using Web Speech API
  - TTS: speak the last bot reply
- Export: download a PDF of the chat
- UI: theme toggle, mobile responsive, FAQ panel, share link

## Security notes
- The repo currently contains client-side API call constants in new.html. DO NOT commit real API keys or publish them publicly.
- Recommended: Move model/API calls to a server-side proxy (Express or similar). Read the API key from environment variables (.env) and never expose it in client JS.
- Add `.env` and any secret files to `.gitignore`.

## Local run (static)
1. From the project folder (Windows):
   - With Node static server: npx serve .
   - Or Python: python -m http.server 3000
2. Open http://localhost:3000/login.html

## Run with simple proxy (recommended)
1. Create an Express proxy server that reads GEN_API_KEY from environment and exposes a safe endpoint (e.g., /api/generate) that forwards requests to the model provider.
2. Update client to call your proxy endpoint instead of including the API key in new.html.

Example .env (do NOT commit)
GEN_API_KEY=your_real_api_key_here

Add to .gitignore:
.env
node_modules/

## Suggested improvements / next steps
- Replace client-side dummy auth with real server-side auth + JWT/session management.
- Persist chats on the server (SQLite/Mongo/Postgres) for multi-device sync.
- Integrate a vector DB (Pinecone/Weaviate/FAISS) for document search / QA.
- Add rate limiting, logging, and moderation before sending prompts to the model.
- Add unit tests and CI, and provide Dockerfile for reproducible deployments.



## Suggested repo name
lekhrajs-service-bot

## Credits
Built with pdf.js, mammoth.js, jsPDF and the Web Speech<img width="1903" height="903" alt="image" src="https://github.com/user-attachments/assets/67b57964-6a56-4c79-878d-ec759ffba567" />
