# ROBOGENIUS AI — Windows quick start

## Easiest way to run it

1. Extract the ZIP file (right-click it → **Extract All**).
2. Open the extracted `robogenius-ai` folder.
3. Double-click **START.bat**.
4. The first launch installs the required packages. This needs an internet connection.
5. If Notepad opens `.env`, you can add an AI provider key. Save and close Notepad.
6. Your browser should open `http://localhost:5173`.

Keep the black terminal window open while using the website. To stop it, click that window and press **Ctrl+C**.

## Required software

Install Node.js LTS from https://nodejs.org/ if START.bat says Node.js is missing. After installing, close and reopen the folder, then double-click START.bat again.

The project uses Vite 8, which requires a modern Node.js version (Node 20.19+ or 22.12+).

## JARVIS AI key

The site can open without an AI key, but JARVIS cannot generate real AI answers until a valid provider API key is configured.

Open `.env` and set ONE provider:

For Anthropic:
- `AI_PROVIDER=anthropic`
- `ANTHROPIC_API_KEY=your_key_here`

For OpenAI:
- `AI_PROVIDER=openai`
- `OPENAI_API_KEY=your_key_here`

For Gemini:
- `AI_PROVIDER=gemini`
- `GEMINI_API_KEY=your_key_here`

Save `.env`, stop the running server with Ctrl+C, and run START.bat again.

An ordinary Claude/ChatGPT subscription does not automatically include API credits. API access may be billed separately by the provider. Never share your `.env` file or API key.

## Current project status

This ZIP contains the initial project foundation: the landing page, text-chat interface, and backend API structure. The animated 3D JARVIS face, live voice conversation, full project library, PictoBlox/STEMpedia academy, code lab, and other advanced features are not yet implemented in this ZIP.

## Troubleshooting

- If the browser says it cannot connect, wait a few seconds and refresh.
- If `npm install` fails, check your internet connection and run START.bat again.
- If JARVIS reports a missing key, configure `.env` as described above.
- Do not close the terminal window while the website is running.
