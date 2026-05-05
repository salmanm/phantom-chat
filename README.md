# 👻 Phantom — Ephemeral E2E Encrypted Chat PWA

A private, serverless chat app for two friends. No database. No accounts. Messages disappear at midnight.

## How it works

- **WebRTC (PeerJS)** — direct peer-to-peer data channel. Messages never touch a server.
- **ECDH + AES-GCM** — full end-to-end encryption using the browser's WebCrypto API. Keys are generated fresh each session, never stored.
- **sessionStorage** — messages live only in the browser's session memory and are wiped at midnight every day.
- **PWA** — installable on iPhone and Android like a real app.

## Usage

1. **Person A** opens the app → taps **New Session** → gets a 6-character room code
2. **Person A** shares the code with their friend (copy/paste or native share sheet)
3. **Person B** opens the app → enters the code → tap **Join Session**
4. A WebRTC connection is established and an encrypted tunnel is negotiated automatically
5. Chat away — no one else can read it, not even the signaling server

## Deploy in 2 minutes

This is a static site. Host the 4 files anywhere:

### Option A: Netlify (recommended, free)
```
1. Go to netlify.com → drag & drop this folder into the deploy area
2. Done. You get an HTTPS URL instantly.
```

### Option B: Vercel
```bash
npm i -g vercel
cd phantom
vercel --prod
```

### Option C: GitHub Pages
```bash
git init && git add . && git commit -m "Phantom"
# Push to a GitHub repo, enable Pages from repo settings
```

### Option D: Local (same WiFi only)
```bash
# Requires HTTPS for WebCrypto — use a local HTTPS server
npx serve . --ssl-cert /path/to/cert.pem --ssl-key /path/to/key.pem
# Or use ngrok for a quick HTTPS tunnel:
npx serve . &
npx ngrok http 3000
```

> **Important**: WebCrypto and WebRTC require **HTTPS**. All the above options provide HTTPS automatically. Local `http://localhost` also works for testing.

## Install as app on phone

After deploying:
- **iPhone**: Open in Safari → Share button → "Add to Home Screen"
- **Android**: Open in Chrome → ⋮ menu → "Add to Home screen" / "Install app"

## Privacy properties

| Property | Detail |
|---|---|
| Server storage | ❌ None |
| Message encryption | ✅ AES-256-GCM |
| Key exchange | ✅ ECDH P-256 |
| Key storage | ❌ Keys only in memory |
| Message persistence | ⏱ sessionStorage, wiped at midnight |
| Signaling server | PeerJS cloud (only sees peer IDs, not messages) |
| Metadata | Minimal — PeerJS sees connection events only |

## Files

```
phantom/
├── index.html     — entire app (single file)
├── manifest.json  — PWA manifest
├── sw.js          — service worker (caches app shell only)
├── icon-192.png   — app icon
└── icon-512.png   — app icon (large)
```
