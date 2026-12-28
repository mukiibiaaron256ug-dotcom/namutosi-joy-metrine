# Namutosi Joy Metrine

A React + TypeScript AI chat interface, Express AI proxy, and Capacitor Android wrapper.

## Requirements
- Node.js 20 or newer
- An AI provider API key
- A server/host capable of running Node.js for the backend

## Run the website locally

```bash
npm install
npm run dev
```

## Run the AI backend

In a second terminal, install and configure the backend:

```bash
cd server
npm install
cp .env.example .env
```

Edit `server/.env` and add your real provider key.

Create `server/.env` with:

```env
AI_API_KEY=your_real_provider_key
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
PORT=8787
```

Start it:

```bash
npm start
```

For local development, Vite proxies `/api` requests to `http://127.0.0.1:8787`. For deployment, set `VITE_AI_SERVER_URL` to your backend's public HTTPS URL before building. Never put the secret API key in a `VITE_` variable.

## Android

Install dependencies and create the native Android project:

```bash
npm install
npx cap add android
npm run android:sync
```

Open the generated Android project in Android Studio to build a local APK, or use the GitHub Actions workflow in `.github/workflows/android.yml`.

## Hosting
Deploy the frontend as a static site and the `server/` directory as a Node.js service. Set `VITE_AI_SERVER_URL` to the public HTTPS URL of your backend at frontend build time. For GitHub Actions, add a repository Actions variable named `VITE_AI_SERVER_URL`. On the backend, set `AI_API_KEY`, `AI_BASE_URL`, `AI_MODEL`, and `ALLOWED_ORIGIN` in your hosting provider's environment settings.

## Notes
- The API key must only exist on the backend.
- Browser speech recognition and available voices vary by browser and device. The app selects a voice with a likely feminine name when one is installed; it cannot guarantee a female voice on every device.
- Chat history is stored in the browser's local storage on that device.
