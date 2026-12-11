# ROBOGENIUS AI (Phases 1-3)
## Run on Windows
1. Install Node.js LTS from https://nodejs.org (restart your terminal after).
2. Unzip this folder, open it in VS Code, open Terminal.
3. `npm install`
4. Copy `.env.example` to `.env` (`copy .env.example .env`), open it, paste ONE API key, set AI_PROVIDER.
5. `npm run dev`  then open http://localhost:5173
If you change `.env`, stop (Ctrl+C) and run `npm run dev` again.
## Folders
- server/index.js  -> secure backend (API keys live only here)
- src/pages        -> Home.jsx, Jarvis.jsx (add new pages here)
- src/components   -> reusable pieces (Particles.jsx)
- src/styles.css   -> all colours and styling
