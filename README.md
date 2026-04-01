# Mise — Kitchen App

## Run the frontend (2 minutes)

```bash
cd mise-app
npm install
npm run dev
```

Open http://localhost:5173

---

## Run the API proxy (needed for AI features)

```bash
cd mise-proxy
npm install
cp .env.example .env
# Edit .env — add your ANTHROPIC_API_KEY and set MISE_MEMBER_SECRET
node server.js
```

Proxy runs on http://localhost:3001

---

## Project structure

```
mise-app/          ← React frontend (Vite)
  src/
    MiseLuxury.jsx ← Main app component
    main.jsx       ← Entry point
    index.css      ← Global reset
  index.html
  vite.config.js
  package.json

mise-proxy/        ← Express API proxy
  server.js
  package.json
  .env.example
```

---

## How AI features work

1. User becomes a Mise Member (membership screen in the app)
2. App sends requests to your Express proxy at localhost:3001
3. Proxy verifies the membership token, then forwards to Anthropic
4. Your API key stays on the server — never in the browser

For production: replace the static token check in server.js with a real
Stripe webhook + database membership lookup.

---

## Tech stack

- React 18 + Vite
- Lora + DM Sans (Google Fonts)
- Anthropic claude-sonnet-4-20250514
- Express proxy for API key security
