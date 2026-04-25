require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const OpenAI = require('openai');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// ─── Middleware ───────────────────────────────────────────────
app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '10mb' }));

const upload = multer({ dest: 'uploads/' });

// ─── OpenAI Client (initialised per-request so key can change) ─
function getOpenAI(apiKey) {
  const key = apiKey || process.env.OPENAI_API_KEY;
  if (!key) throw new Error('Kein OpenAI API-Key angegeben. Setze OPENAI_API_KEY in .env oder sende ihn im Request-Body.');
  return new OpenAI({ apiKey: key });
}

// ─── Health check ─────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'SocialAI Manager Backend läuft ✓', version: '1.0.0' });
});

// ─── POST /api/generate-text ──────────────────────────────────
// Body: { apiKey?, platform, tone, topic, contentType, newsSearch }
app.post('/api/generate-text', async (req, res) => {
  try {
    const { apiKey, platform, tone, topic, contentType, newsSearch, companyProfile } = req.body;
    const openai = getOpenAI(apiKey);

    const platformInstructions = {
      linkedin: 'LinkedIn-Post: professionell, 150–300 Wörter, mit Emojis, 5–8 Hashtags am Ende, Zeilenabstände für Lesbarkeit',
      instagram: 'Instagram-Caption: emotional, 50–150 Wörter, bis zu 30 Hashtags, Call-to-Action am Ende',
      facebook: 'Facebook-Post: freundlich & konversationell, 100–200 Wörter, 2–3 Hashtags, Engagement-Frage am Ende',
    };

    const systemPrompt = `Du bist ein professioneller Social-Media-Texter für das Unternehmen "${companyProfile?.name || 'Acme Corp'}" 
in der Branche "${companyProfile?.industry || 'SaaS / Marketing Technology'}".
Ton: ${tone}. Sprache: Deutsch oder Englisch je nach Thema.
Schreibe ausschließlich den Post-Text ohne Erklärungen oder Metadaten.`;

    const userPrompt = `Erstelle einen ${contentType || 'Post'} für ${platform}.
${platformInstructions[platform] || ''}
${topic ? `Thema: ${topic}` : 'Thema: Allgemeines Branding und Mehrwert unserer Produkte'}
${newsSearch ? 'Beziehe aktuelle Trends und Neuigkeiten aus der Branche mit ein.' : ''}
Schreibe direkt den fertigen Post, keine Einleitung.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      max_tokens: 800,
      temperature: 0.85,
    });

    const text = completion.choices[0].message.content;

    // Extract hashtags
    const hashtags = (text.match(/#\w+/g) || []).slice(0, 30);

    // Best posting times by platform
    const bestTimes = {
      linkedin: 'Dienstag–Donnerstag, 9–11 Uhr',
      instagram: 'Montag, Mittwoch, Freitag, 11–13 Uhr & 19–21 Uhr',
      facebook: 'Mittwoch, 13–15 Uhr',
    };

    res.json({
      success: true,
      platform,
      text,
      hashtags,
      charCount: text.length,
      bestTime: bestTimes[platform] || 'Dienstag–Donnerstag, 9–11 Uhr',
      tokens: completion.usage,
    });
  } catch (err) {
    console.error('generate-text error:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── POST /api/generate-story ────────────────────────────────
// Body: { apiKey?, topic, tone }
app.post('/api/generate-story', async (req, res) => {
  try {
    const { apiKey, topic, tone } = req.body;
    const openai = getOpenAI(apiKey);

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{
        role: 'user',
        content: `Erstelle 3 Instagram Story-Slides zum Thema "${topic || 'Social Media Marketing'}".
Ton: ${tone || 'Inspirational'}.
Antworte im JSON-Format:
[
  {"slide": 1, "text": "...", "emoji": "🚀"},
  {"slide": 2, "text": "...", "emoji": "✅"},
  {"slide": 3, "text": "...", "emoji": "🎯"}
]
Jeder Text max. 80 Zeichen. Nur JSON, keine Erklärungen.`,
      }],
      max_tokens: 400,
      temperature: 0.9,
      response_format: { type: 'json_object' },
    });

    const raw = completion.choices[0].message.content;
    let slides;
    try {
      const parsed = JSON.parse(raw);
      slides = Array.isArray(parsed) ? parsed : parsed.slides || parsed.story || [];
    } catch {
      slides = [
        { slide: 1, text: 'Story Slide 1', emoji: '🚀' },
        { slide: 2, text: 'Story Slide 2', emoji: '✅' },
        { slide: 3, text: 'Story Slide 3', emoji: '🎯' },
      ];
    }
    res.json({ success: true, slides });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── POST /api/generate-reel ─────────────────────────────────
// Body: { apiKey?, topic, tone }
app.post('/api/generate-reel', async (req, res) => {
  try {
    const { apiKey, topic, tone } = req.body;
    const openai = getOpenAI(apiKey);

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{
        role: 'user',
        content: `Erstelle ein komplettes Reel-Skript (60 Sekunden) zum Thema "${topic || 'Social Media Wachstum'}".
Ton: ${tone || 'Casual'}.
Antworte im JSON-Format:
{
  "hook": "Die ersten 3 Sekunden – aufmerksamkeitsstark",
  "script": "Vollständiges Skript mit Zeitangaben [0-3s], [3-15s] usw.",
  "cta": "Call to Action am Ende",
  "music": "Empfohlener Musik-Mood",
  "overlays": ["Text 1", "Text 2", "Text 3", "Text 4", "Text 5"],
  "scenes": [
    {"time": "0–3s", "label": "Hook", "desc": "Beschreibung", "emoji": "🪝"},
    {"time": "3–15s", "label": "Setup", "desc": "Beschreibung", "emoji": "🎤"}
  ]
}
Nur JSON, keine Erklärungen.`,
      }],
      max_tokens: 1000,
      temperature: 0.85,
      response_format: { type: 'json_object' },
    });

    const data = JSON.parse(completion.choices[0].message.content);
    res.json({ success: true, ...data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── POST /api/generate-image ────────────────────────────────
// Body: { apiKey?, prompt, size?, quality?, style? }
app.post('/api/generate-image', async (req, res) => {
  try {
    const { apiKey, prompt, size = '1024x1024', quality = 'standard', style = 'vivid' } = req.body;
    if (!prompt) return res.status(400).json({ success: false, error: 'Kein Prompt angegeben' });

    const openai = getOpenAI(apiKey);

    const response = await openai.images.generate({
      model: 'dall-e-3',
      prompt: prompt,
      n: 1,
      size,
      quality,
      style,
    });

    const imageUrl = response.data[0].url;
    const revisedPrompt = response.data[0].revised_prompt;

    res.json({ success: true, url: imageUrl, revisedPrompt });
  } catch (err) {
    console.error('generate-image error:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── POST /api/generate-image-variations ─────────────────────
// Body: { apiKey?, prompt, count? }  → generates multiple options
app.post('/api/generate-image-variations', async (req, res) => {
  try {
    const { apiKey, prompts } = req.body; // prompts: string[]
    if (!prompts?.length) return res.status(400).json({ success: false, error: 'Keine Prompts angegeben' });

    const openai = getOpenAI(apiKey);

    const results = await Promise.all(
      prompts.map(prompt =>
        openai.images.generate({ model: 'dall-e-3', prompt, n: 1, size: '1024x1024' })
          .then(r => ({ url: r.data[0].url, prompt }))
          .catch(e => ({ url: null, error: e.message, prompt }))
      )
    );

    res.json({ success: true, images: results });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── POST /api/generate-image-prompt ─────────────────────────
// Asks GPT to create the best DALL-E prompt for a given post
app.post('/api/generate-image-prompt', async (req, res) => {
  try {
    const { apiKey, postText, platform, tone } = req.body;
    const openai = getOpenAI(apiKey);

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{
        role: 'user',
        content: `Erstelle einen optimierten DALL-E 3 Bildprompt für diesen Social-Media-Post:

Post: "${postText?.slice(0, 300)}"
Plattform: ${platform}
Ton: ${tone}

Der Prompt soll:
- Auf Englisch sein (DALL-E funktioniert besser mit englischen Prompts)
- Konkret und visuell beschreiben (Stil, Farben, Komposition, Licht)
- Zur Plattform passen (${platform === 'instagram' ? 'Instagram: trendig, farbig, lifestyle' : platform === 'linkedin' ? 'LinkedIn: professionell, clean, business' : 'Facebook: freundlich, warm, community'})
- Max. 200 Wörter

Antworte NUR mit dem Prompt, keine Erklärungen.`,
      }],
      max_tokens: 250,
      temperature: 0.7,
    });

    res.json({ success: true, prompt: completion.choices[0].message.content });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── POST /api/analyze-website ───────────────────────────────
// Body: { apiKey?, url }
app.post('/api/analyze-website', async (req, res) => {
  try {
    const { apiKey, url } = req.body;
    if (!url) return res.status(400).json({ success: false, error: 'Keine URL angegeben' });

    const openai = getOpenAI(apiKey);

    // Simulate website scraping (in production use puppeteer or cheerio)
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{
        role: 'user',
        content: `Analysiere die Website "${url}" und erstelle ein Unternehmensprofil.
Falls du die Website nicht kennst, erstelle ein realistisches Beispiel-Profil für ein Unternehmen mit dieser Domain.

Antworte im JSON-Format:
{
  "companyName": "...",
  "industry": "...",
  "services": ["...", "..."],
  "tone": "Professional",
  "keyMessages": ["...", "..."],
  "targetAudience": "...",
  "competitors": ["...", "..."],
  "brandColors": ["#hex1", "#hex2"]
}
Nur JSON.`,
      }],
      max_tokens: 500,
      temperature: 0.3,
      response_format: { type: 'json_object' },
    });

    const profile = JSON.parse(completion.choices[0].message.content);
    res.json({ success: true, profile });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── POST /api/upload-pdf ────────────────────────────────────
// Multipart: file (PDF), apiKey (field)
app.post('/api/upload-pdf', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, error: 'Keine Datei hochgeladen' });

    const apiKey = req.body.apiKey;
    const openai = getOpenAI(apiKey);

    // Parse PDF
    let pdfText = '';
    try {
      const pdfParse = require('pdf-parse');
      const fileBuffer = fs.readFileSync(req.file.path);
      const parsed = await pdfParse(fileBuffer);
      pdfText = parsed.text.slice(0, 4000); // limit to 4k chars
    } catch (e) {
      pdfText = `PDF-Datei: ${req.file.originalname}`;
    } finally {
      // Clean up temp file
      fs.unlink(req.file.path, () => {});
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{
        role: 'user',
        content: `Extrahiere aus diesem Dokument ein Unternehmensprofil:

${pdfText}

Antworte im JSON-Format:
{
  "companyName": "...",
  "industry": "...",
  "services": ["..."],
  "keyMessages": ["..."],
  "targetAudience": "...",
  "tone": "Professional"
}
Nur JSON.`,
      }],
      max_tokens: 400,
      temperature: 0.2,
      response_format: { type: 'json_object' },
    });

    const profile = JSON.parse(completion.choices[0].message.content);
    res.json({ success: true, profile, filename: req.file.originalname });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── POST /api/schedule-post ─────────────────────────────────
// Body: { platform, text, scheduledAt }
app.post('/api/schedule-post', async (req, res) => {
  const { platform, text, scheduledAt } = req.body;
  // In production: save to DB and queue with a job scheduler (e.g. Bull + Redis)
  console.log(`[SCHEDULE] ${platform} @ ${scheduledAt}: ${text?.slice(0, 60)}…`);
  res.json({ success: true, message: 'Post eingeplant (Demo-Modus)', id: `post_${Date.now()}` });
});

// ─── POST /api/publish-post ──────────────────────────────────
// Body: { platform, text, imageUrl?, accessToken }
app.post('/api/publish-post', async (req, res) => {
  const { platform, text, imageUrl, accessToken } = req.body;
  // TODO: Integrate with platform APIs using accessToken
  // Facebook: POST /me/feed via Graph API
  // Instagram: POST /me/media then /me/media_publish via Graph API
  // LinkedIn: POST /ugcPosts via LinkedIn API
  console.log(`[PUBLISH] ${platform}: ${text?.slice(0, 60)}…`);
  res.json({
    success: true,
    message: `Post auf ${platform} veröffentlicht (Demo-Modus)`,
    postId: `${platform}_${Date.now()}`,
    note: 'Für echte Veröffentlichung OAuth-Token der Plattform benötigt — siehe README.md',
  });
});

// ─── GET /api/analytics ──────────────────────────────────────
app.get('/api/analytics', (req, res) => {
  // In production: fetch real data from platform APIs
  res.json({
    success: true,
    summary: {
      impressions: 98420,
      engagements: 12840,
      followerGrowth: 1284,
      topPlatform: 'Instagram',
    },
    dailyImpressions: [4200, 6800, 5100, 9200, 7400, 12100, 15300],
    platformBreakdown: { instagram: 48, linkedin: 33, facebook: 19 },
  });
});

// ─── Start server ─────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 SocialAI Manager Backend läuft auf http://localhost:${PORT}`);
  console.log(`\nEndpoints:`);
  console.log(`  GET  /api/health`);
  console.log(`  POST /api/generate-text`);
  console.log(`  POST /api/generate-story`);
  console.log(`  POST /api/generate-reel`);
  console.log(`  POST /api/generate-image          ← DALL-E 3`);
  console.log(`  POST /api/generate-image-prompt`);
  console.log(`  POST /api/analyze-website`);
  console.log(`  POST /api/upload-pdf`);
  console.log(`  POST /api/schedule-post`);
  console.log(`  POST /api/publish-post`);
  console.log(`  GET  /api/analytics`);
  console.log(`\n⚙️  API-Key: Setze OPENAI_API_KEY in backend/.env`);
  console.log(`   oder sende "apiKey" im Request-Body mit.\n`);
});
