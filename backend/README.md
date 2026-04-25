# SocialAI Manager — Backend Setup

## Schnellstart (5 Minuten)

### 1. Voraussetzungen
- [Node.js](https://nodejs.org) v18 oder neuer
- Ein [OpenAI API-Key](https://platform.openai.com/api-keys)

### 2. Backend starten

```bash
# In den Backend-Ordner wechseln
cd backend

# Abhängigkeiten installieren
npm install

# .env Datei erstellen
cp .env.example .env

# API-Key in .env eintragen (mit Editor öffnen)
# OPENAI_API_KEY=sk-proj-dein-key-hier

# Server starten
npm start
```

Der Server läuft dann auf **http://localhost:3001**

### 3. Frontend öffnen

Öffne `index.html` im Browser (oder nutze einen lokalen Server wie Live Server in VS Code).

Das Frontend erkennt automatisch, ob das Backend läuft (grüner Status-Indikator oben im Content Generator).

---

## API-Endpoints

| Method | Endpoint | Beschreibung |
|--------|----------|--------------|
| GET | `/api/health` | Server-Status prüfen |
| POST | `/api/generate-text` | Social-Media-Text generieren (GPT-4o) |
| POST | `/api/generate-story` | Instagram Story Slides generieren |
| POST | `/api/generate-reel` | Reel-Skript + Storyboard generieren |
| POST | `/api/generate-image` | Bild generieren (DALL-E 3) |
| POST | `/api/generate-image-prompt` | Optimierten Bildprompt erstellen |
| POST | `/api/analyze-website` | Website analysieren & Profil extrahieren |
| POST | `/api/upload-pdf` | PDF hochladen & Profil extrahieren |
| POST | `/api/schedule-post` | Post einplanen |
| POST | `/api/publish-post` | Post veröffentlichen |
| GET | `/api/analytics` | Analytics-Daten abrufen |

---

## Request-Beispiele

### Text generieren
```json
POST /api/generate-text
{
  "apiKey": "sk-proj-...",
  "platform": "linkedin",
  "tone": "Professional",
  "topic": "KI im Marketing",
  "contentType": "Post"
}
```

### Bild generieren (DALL-E 3)
```json
POST /api/generate-image
{
  "apiKey": "sk-proj-...",
  "prompt": "Professional flat-lay of laptop with analytics dashboard, marble desk, soft lighting",
  "size": "1024x1024",
  "quality": "standard"
}
```

---

## Social Media APIs verbinden (nächste Schritte)

Für echtes Posten auf Plattformen brauchst du OAuth-Tokens:

### Facebook & Instagram
1. Gehe zu [developers.facebook.com](https://developers.facebook.com)
2. Erstelle eine App → Instagram Basic Display API
3. Füge `accessToken` zu `.env` hinzu: `FACEBOOK_ACCESS_TOKEN=...`

### LinkedIn
1. Gehe zu [linkedin.com/developers](https://linkedin.com/developers)
2. Erstelle eine App → OAuth 2.0
3. Füge `accessToken` zu `.env` hinzu: `LINKEDIN_ACCESS_TOKEN=...`

---

## Kosten (OpenAI)

| Modell | Kosten |
|--------|--------|
| GPT-4o (Text) | ~$0.005 pro Generation |
| DALL-E 3 (1024x1024) | $0.040 pro Bild |
| DALL-E 3 (HD) | $0.080 pro Bild |

---

## Entwicklungsmodus (mit Auto-Reload)

```bash
npm run dev
```
