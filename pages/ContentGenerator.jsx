const { useState, useRef, useEffect } = React;

const BACKEND_URL = 'http://localhost:3001';
const getStoredKey = () => localStorage.getItem('openai_api_key') || '';

// Check if backend is reachable
async function checkBackend() {
  try {
    const r = await fetch(`${BACKEND_URL}/api/health`, { signal: AbortSignal.timeout(2000) });
    return r.ok;
  } catch { return false; }
}

async function generateImage(prompt, apiKey) {
  const resp = await fetch(`${BACKEND_URL}/api/generate-image`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, apiKey }),
  });
  const data = await resp.json();
  if (!data.success) throw new Error(data.error || 'Bildgenerierung fehlgeschlagen');
  return data.url;
}

async function generateText(params) {
  const resp = await fetch(`${BACKEND_URL}/api/generate-text`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const data = await resp.json();
  if (!data.success) throw new Error(data.error);
  return data;
}

async function generateReel(params) {
  const resp = await fetch(`${BACKEND_URL}/api/generate-reel`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const data = await resp.json();
  if (!data.success) throw new Error(data.error);
  return data;
}

const GENERATED_TEXT = {
  linkedin: `🚀 The future of social media management is here — and it's AI-first.

After analyzing thousands of top-performing posts in the SaaS space, we've identified the 3 content pillars that drive the highest engagement for B2B brands in 2025:

1️⃣ **Educational insights** — share what you know, not just what you sell. Audiences crave actionable takeaways they can use today.

2️⃣ **Behind-the-scenes transparency** — show your process, your team, your failures. Authentic content outperforms polished marketing 3:1.

3️⃣ **Data-backed storytelling** — lead with a surprising stat, then tell the story behind it. Numbers stop the scroll; stories keep them reading.

At Acme Corp, we've built our entire content strategy around these pillars — and the results speak for themselves: 40% growth in engagement this quarter alone.

What content pillar works best for your brand? Drop it in the comments 👇

#SocialMediaMarketing #B2BMarketing #ContentStrategy #AIMarketing #GrowthHacking`,
  instagram: `The secret to 10x engagement? Stop selling, start storytelling. ✨

Here's what we learned after analyzing 1,000+ top posts:
→ Authenticity > perfection
→ Value > promotion  
→ Conversation > broadcasting

Save this for your next content sprint 📌

#ContentMarketing #SocialMediaTips #MarketingStrategy #InstagramMarketing #BusinessGrowth`,
  story: [
    { slide: 1, text: '🤯 We analyzed 1,000+ viral posts.\nHere\'s what they ALL have in common…', bg: '#7c3aed' },
    { slide: 2, text: '✅ Authenticity over perfection\n✅ Value over promotion\n✅ Story over stats', bg: '#3b82f6' },
    { slide: 3, text: 'Save this post & try it on your next piece of content! 🚀', bg: '#10b981' },
  ],
  reel: {
    hook: '"I stopped posting on social media for 30 days. Here\'s what happened to my business..." [dramatic pause + zoom]',
    script: `[0–3s] Hook: Show graph declining, then HUGE spike. Text overlay: "30-day social media experiment"

[3–12s] Setup: "Most brands post content nobody wants to see. We decided to test something radical — posting only when we had REAL value to share."

[12–25s] The experiment: Show before/after stats. "Week 1: Reach dropped 40%. Week 2: Engagement doubled. Week 3: Inbound leads tripled."

[25–45s] The insight: "Quality posts every 3 days beats daily noise. The algorithm rewards saves and shares, not volume."

[45–55s] Reveal results: "3x more leads. 2x more followers. And we only posted 8 times all month."

[55–60s] CTA: "Comment 'STRATEGY' and I'll send you our exact content template."`,
    cta: "Comment 'STRATEGY' for the free template 👇",
    music: 'Upbeat corporate/tech — moderate energy, no lyrics (e.g. "Progress" by Artlist)',
    scenes: [
      { time: '0–3s', label: 'Hook', desc: 'Dramatic graph reveal with zoom effect', color: '#ef4444' },
      { time: '3–12s', label: 'Setup', desc: 'Talking head: problem statement', color: '#f59e0b' },
      { time: '12–25s', label: 'Experiment', desc: 'Screen recording of stats dashboard', color: '#3b82f6' },
      { time: '25–45s', label: 'Insight', desc: 'Text overlay with key learning', color: '#7c3aed' },
      { time: '45–55s', label: 'Results', desc: 'Split screen: before vs after metrics', color: '#10b981' },
      { time: '55–60s', label: 'CTA', desc: 'Comment prompt with text animation', color: '#ec4899' },
    ],
    overlays: ['30-day experiment', 'Week 1: -40% reach', 'Week 2: 2x engagement', 'Week 3: 3x leads', 'The result →'],
  },
};

const IMAGE_PROMPTS = {
  linkedin: 'Professional flat-lay of a laptop with analytics dashboard on screen, notebook with "Content Strategy" written, coffee cup, clean white marble desk, top-down view, soft natural lighting, business editorial photography style',
  instagram: 'Vibrant lifestyle flat-lay with smartphone showing social media app, tropical plants, pastel colored notebook, trendy coffee cup, warm golden hour lighting, Instagram aesthetic, highly saturated colors',
  facebook: 'Friendly diverse team of young professionals gathered around a laptop in a bright modern office, candid natural smiles, warm lighting, community and collaboration theme',
  reel: 'Dynamic split-screen showing a person filming content on left and viral social media metrics on right, neon purple and blue gradient background, modern tech aesthetic, cinematic composition',
};

const HISTORY = [
  { id: 1, platform: 'linkedin', topic: 'AI in B2B Marketing', date: 'Apr 25, 2026', tone: 'Professional' },
  { id: 2, platform: 'instagram', topic: 'Product Launch Announcement', date: 'Apr 24, 2026', tone: 'Inspirational' },
  { id: 3, platform: 'facebook', topic: 'Weekly Tips Roundup', date: 'Apr 23, 2026', tone: 'Casual' },
  { id: 4, platform: 'linkedin', topic: 'Q1 Growth Results', date: 'Apr 22, 2026', tone: 'Professional' },
];

const ContentGenerator = ({ addToast }) => {
  const [platforms, setPlatforms] = useState({ facebook: true, instagram: true, linkedin: true });
  const [contentType, setContentType] = useState('Post');
  const [tone, setTone] = useState('Professional');
  const [topic, setTopic] = useState('');
  const [newsToggle, setNewsToggle] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [tab, setTab] = useState('linkedin');
  const [copied, setCopied] = useState({});

  // Image generation state
  const [apiKey, setApiKey] = useState(getStoredKey);
  const [backendOnline, setBackendOnline] = useState(null); // null=checking, true, false
  const [imgState, setImgState] = useState({ linkedin: null, instagram: null, reel: null });
  const [imgLoading, setImgLoading] = useState({ linkedin: false, instagram: false, reel: false });
  const [imgError, setImgError] = useState({ linkedin: null, instagram: null, reel: null });
  const [generatedContent, setGeneratedContent] = useState({});
  const [imagePrompt, setImagePrompt] = useState('');

  const saveKey = (k) => { setApiKey(k); localStorage.setItem('openai_api_key', k); };

  // Check backend on mount
  useEffect(() => {
    checkBackend().then(ok => setBackendOnline(ok));
    const interval = setInterval(() => checkBackend().then(ok => setBackendOnline(ok)), 8000);
    return () => clearInterval(interval);
  }, []);

  const generate = async () => {
    setGenerating(true);
    setImgState({ linkedin: null, instagram: null, reel: null });
    setImgError({ linkedin: null, instagram: null, reel: null });

    if (backendOnline) {
      try {
        // Generate text for active platforms via backend
        const results = {};
        const activePlatforms = Object.keys(platforms).filter(p => platforms[p]);
        await Promise.all(activePlatforms.map(async (p) => {
          const data = await generateText({ apiKey, platform: p, tone, topic, contentType, newsSearch: newsToggle });
          results[p] = data;
        }));
        if (results.linkedin) setGeneratedContent(c => ({ ...c, linkedin: results.linkedin }));
        if (results.instagram) setGeneratedContent(c => ({ ...c, instagram: results.instagram }));
        setGenerated(true);
        addToast('Content erfolgreich generiert!', 'success');
      } catch (e) {
        addToast(`Fehler: ${e.message}`, 'error');
      }
    } else {
      // Demo mode with static content
      setTimeout(() => setGenerated(true), 1400);
    }
    setGenerating(false);
  };

  const genImage = async (platform) => {
    if (!apiKey) { setShowKeyInput(true); addToast('Bitte OpenAI API-Key eingeben!', 'error'); return; }
    setImgLoading(l => ({ ...l, [platform]: true }));
    setImgError(e => ({ ...e, [platform]: null }));
    try {
      const prompt = topic
        ? `${topic} — ${IMAGE_PROMPTS[platform] || IMAGE_PROMPTS.linkedin}`
        : IMAGE_PROMPTS[platform] || IMAGE_PROMPTS.linkedin;
      const url = await generateImage(prompt, apiKey);
      setImgState(s => ({ ...s, [platform]: url }));
      addToast('Bild erfolgreich generiert!', 'success');
    } catch (e) {
      setImgError(err => ({ ...err, [platform]: e.message }));
      addToast(`Fehler: ${e.message}`, 'error');
    } finally {
      setImgLoading(l => ({ ...l, [platform]: false }));
    }
  };

  const copy = (key, text) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(c => ({ ...c, [key]: true }));
    addToast('Kopiert!', 'success');
    setTimeout(() => setCopied(c => ({ ...c, [key]: false })), 2000);
  };

  const TABS = [
    { id: 'linkedin', label: 'LinkedIn Post', Icon: LIIcon },
    { id: 'instagram', label: 'Instagram + Story', Icon: IGIcon },
    { id: 'reel', label: 'Reel Script + Storyboard', Icon: FBIcon },
  ];

  const ImageBox = ({ platform }) => {
    const img = imgState[platform];
    const loading = imgLoading[platform];
    const error = imgError[platform];
    const prompt = topic ? `${topic} — ${IMAGE_PROMPTS[platform]}` : IMAGE_PROMPTS[platform];

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {/* Image display / placeholder */}
        <div style={{
          borderRadius: 12, overflow: 'hidden',
          border: `1px solid ${img ? 'rgba(124,58,237,0.4)' : 'var(--border)'}`,
          background: 'rgba(255,255,255,0.03)',
          aspectRatio: '1 / 1', position: 'relative',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {img ? (
            <>
              <img src={img} alt="Generated" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <a href={img} download="generated_image.png" target="_blank" style={{
                position: 'absolute', bottom: 8, right: 8,
                background: 'rgba(0,0,0,0.7)', borderRadius: 8, padding: '6px 10px',
                color: '#fff', fontSize: 12, textDecoration: 'none',
                display: 'flex', alignItems: 'center', gap: 5,
              }}>
                <Icons.Download size={12} /> Download
              </a>
            </>
          ) : loading ? (
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: 40, height: 40, border: '3px solid rgba(124,58,237,0.3)', borderTopColor: 'var(--purple)', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 12px' }} />
              <div style={{ fontSize: 13, color: 'var(--text2)' }}>DALL-E 3 generiert…</div>
              <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 4 }}>~15–30 Sekunden</div>
            </div>
          ) : error ? (
            <div style={{ textAlign: 'center', padding: 20 }}>
              <div style={{ fontSize: 22, marginBottom: 8 }}>⚠️</div>
              <div style={{ fontSize: 12.5, color: 'var(--red)', marginBottom: 10 }}>{error}</div>
              <Btn size="sm" variant="secondary" onClick={() => genImage(platform)}>Erneut versuchen</Btn>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: 24 }}>
              <Icons.Layers size={36} color="var(--text3)" />
              <div style={{ fontSize: 13, color: 'var(--text2)', marginTop: 10, marginBottom: 4 }}>KI-Bild generieren</div>
              <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 14, lineHeight: 1.5, maxWidth: 200 }}>via DALL-E 3 · Echte OpenAI API</div>
              <Btn size="sm" variant="primary" icon={<Icons.Sparkles size={13} />} onClick={() => genImage(platform)}>
                Bild generieren
              </Btn>
            </div>
          )}
        </div>

        {/* Prompt preview */}
        <div style={{ padding: '10px 12px', borderRadius: 8, background: 'rgba(124,58,237,0.07)', border: '1px solid rgba(124,58,237,0.2)' }}>
          <div style={{ fontSize: 10, color: 'var(--purple-light)', fontWeight: 700, marginBottom: 4 }}>🎨 BILDPROMPT (DALL-E 3)</div>
          <div style={{ fontSize: 11.5, color: 'var(--text2)', lineHeight: 1.5 }}>{prompt.slice(0, 120)}…</div>
        </div>

        {/* API key */}
        {!apiKey && (
          <div style={{ padding: '10px 12px', borderRadius: 8, background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)' }}>
            <div style={{ fontSize: 11, color: 'var(--red)', fontWeight: 600, marginBottom: 6 }}>⚠ OpenAI API-Key erforderlich</div>
            <div style={{ display: 'flex', gap: 6 }}>
              <input
                type="password" placeholder="sk-..." value={apiKey}
                onChange={e => saveKey(e.target.value)}
                style={{ flex: 1, background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border)', borderRadius: 7, padding: '6px 10px', color: 'var(--text)', fontSize: 12, outline: 'none', fontFamily: 'monospace' }}
              />
            </div>
            <div style={{ fontSize: 10, color: 'var(--text3)', marginTop: 5 }}>Key wird lokal im Browser gespeichert (localStorage)</div>
          </div>
        )}

        {apiKey && !img && !loading && (
          <Btn size="sm" variant="primary" icon={<Icons.Sparkles size={13} />} onClick={() => genImage(platform)} style={{ width: '100%', justifyContent: 'center' }}>
            Bild neu generieren (DALL-E 3)
          </Btn>
        )}
      </div>
    );
  };

  return (
    <div className="fade-in" style={{ padding: 24, overflowY: 'auto', height: '100%' }}>

      {/* Backend Status Banner */}
      <div style={{
        marginBottom: 14, padding: '10px 16px', borderRadius: 10,
        background: backendOnline === true ? 'rgba(16,185,129,0.08)' : backendOnline === false ? 'rgba(239,68,68,0.08)' : 'rgba(255,255,255,0.04)',
        border: `1px solid ${backendOnline === true ? 'rgba(16,185,129,0.3)' : backendOnline === false ? 'rgba(239,68,68,0.25)' : 'var(--border)'}`,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{
          width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
          background: backendOnline === true ? 'var(--green)' : backendOnline === false ? 'var(--red)' : 'var(--text3)',
          boxShadow: backendOnline === true ? '0 0 8px var(--green)' : 'none',
          animation: backendOnline === null ? 'pulse 1s infinite' : 'none',
        }}/>
        <div style={{ flex: 1 }}>
          {backendOnline === true && (
            <span style={{ fontSize: 13 }}>
              <span style={{ fontWeight: 600, color: 'var(--green)' }}>Backend online</span>
              <span style={{ color: 'var(--text2)' }}> · Echte KI-Generierung aktiv (GPT-4o + DALL-E 3)</span>
            </span>
          )}
          {backendOnline === false && (
            <span style={{ fontSize: 13 }}>
              <span style={{ fontWeight: 600, color: 'var(--red)' }}>Backend offline</span>
              <span style={{ color: 'var(--text2)' }}> · Demo-Modus aktiv. Starte den Server: </span>
              <code style={{ fontSize: 12, background: 'rgba(255,255,255,0.08)', padding: '1px 6px', borderRadius: 4, color: 'var(--amber)' }}>cd backend && npm install && npm start</code>
            </span>
          )}
          {backendOnline === null && <span style={{ fontSize: 13, color: 'var(--text3)' }}>Verbinde mit Backend…</span>}
        </div>
        {backendOnline === false && (
          <Btn size="xs" variant="secondary" onClick={() => checkBackend().then(ok => setBackendOnline(ok))}>
            <Icons.RefreshCw size={12} /> Erneut prüfen
          </Btn>
        )}
        {backendOnline === true && apiKey && (
          <Badge variant="green">API-Key ✓</Badge>
        )}
      </div>

      {/* API Key input (when backend is online but no key) */}
      {backendOnline && !apiKey && (
        <div style={{
          marginBottom: 14, padding: '12px 16px', borderRadius: 10,
          background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.3)',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <Icons.Sparkles size={16} color="var(--purple-light)" />
          <div style={{ flex: 1, fontSize: 13 }}>
            <span style={{ fontWeight: 600, color: 'var(--purple-light)' }}>OpenAI API-Key für Bildgenerierung: </span>
            <span style={{ color: 'var(--text2)' }}>Schlüssel eingeben, um echte KI-Bilder mit DALL-E 3 zu generieren.</span>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input
              type="password" placeholder="sk-proj-..."
              value={apiKey} onChange={e => saveKey(e.target.value)}
              style={{
                background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border)',
                borderRadius: 8, padding: '7px 12px', color: 'var(--text)', fontSize: 13,
                outline: 'none', width: 200, fontFamily: 'monospace',
              }}
              onFocus={e => e.target.style.borderColor = 'var(--purple)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
            />
            <Badge variant="green">Lokal gespeichert</Badge>
          </div>
        </div>
      )}

      {backendOnline && apiKey && (
        <div style={{
          marginBottom: 14, padding: '8px 14px', borderRadius: 10,
          background: 'var(--green-dim)', border: '1px solid rgba(16,185,129,0.3)',
          display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13 }}>
            <Icons.Check size={14} color="var(--green)" />
            <span style={{ color: 'var(--green)', fontWeight: 600 }}>OpenAI API verbunden</span>
            <span style={{ color: 'var(--text2)' }}>· DALL-E 3 Bildgenerierung aktiv</span>
          </div>
          <button onClick={() => { saveKey(''); }} style={{ background: 'none', border: 'none', fontSize: 11, color: 'var(--text3)', cursor: 'pointer' }}>Key entfernen</button>
        </div>
      )}

      {/* Controls */}
      <Card style={{ padding: 20, marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 8 }}>PLATTFORMEN</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {[
                { key: 'facebook', Icon: FBIcon, label: 'Facebook', color: 'var(--fb)' },
                { key: 'instagram', Icon: IGIcon, label: 'Instagram', color: 'var(--ig)' },
                { key: 'linkedin', Icon: LIIcon, label: 'LinkedIn', color: 'var(--li)' },
              ].map(p => (
                <label key={p.key} style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '7px 12px', borderRadius: 8, cursor: 'pointer',
                  background: platforms[p.key] ? `${p.color}18` : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${platforms[p.key] ? p.color : 'var(--border)'}`,
                  transition: 'all 0.15s', userSelect: 'none',
                }}>
                  <input type="checkbox" checked={platforms[p.key]} onChange={() => setPlatforms(prev => ({ ...prev, [p.key]: !prev[p.key] }))} style={{ display: 'none' }} />
                  <p.Icon size={15} />
                  <span style={{ fontSize: 12.5, fontWeight: 600 }}>{p.label}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 8 }}>CONTENT-TYP</div>
            <Select value={contentType} onChange={setContentType} options={['Post', 'Story', 'Reel Script', 'Carousel']} style={{ minWidth: 130 }} />
          </div>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 8 }}>TON</div>
            <Select value={tone} onChange={setTone} options={['Professional', 'Casual', 'Inspirational', 'Promotional', 'Educational']} style={{ minWidth: 140 }} />
          </div>
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 8 }}>THEMA (OPTIONAL)</div>
            <Input placeholder="Worum geht es in diesem Post?" value={topic} onChange={e => setTopic(e.target.value)} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600 }}>NEWS SUCHEN</div>
            <Toggle checked={newsToggle} onChange={setNewsToggle} />
          </div>
          <Btn
            variant="primary" size="lg" onClick={generate} disabled={generating}
            icon={generating
              ? <div style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
              : <Icons.Sparkles size={17} />
            }
            style={{ background: generating ? 'var(--purple)' : 'linear-gradient(135deg, var(--purple), #6d28d9)', minWidth: 180 }}
          >
            {generating ? 'Generiert…' : 'Content generieren'}
          </Btn>
        </div>
      </Card>

      {/* Generated content */}
      {generated && (
        <div className="fade-in" style={{ marginBottom: 16 }}>
          {/* Tabs */}
          <div style={{ display: 'flex', gap: 4, marginBottom: 0 }}>
            {TABS.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '8px 16px', borderRadius: '10px 10px 0 0',
                background: tab === t.id ? 'var(--card)' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${tab === t.id ? 'var(--border2)' : 'var(--border)'}`,
                borderBottom: tab === t.id ? '1px solid var(--card)' : '1px solid var(--border)',
                color: tab === t.id ? 'var(--text)' : 'var(--text2)',
                cursor: 'pointer', fontSize: 13, fontWeight: tab === t.id ? 600 : 400,
                fontFamily: "'DM Sans',sans-serif",
              }}>
                <t.Icon size={14} /> {t.label}
              </button>
            ))}
          </div>

          <Card style={{ borderRadius: '0 12px 12px 12px', padding: 20 }}>

            {/* ── LINKEDIN TAB ── */}
            {tab === 'linkedin' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20 }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)' }}>GENERIERTER POST</span>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <Btn size="xs" variant="secondary" icon={<Icons.Copy size={12} />} onClick={() => copy('li', GENERATED_TEXT.linkedin)}>
                        {copied.li ? 'Kopiert!' : 'Kopieren'}
                      </Btn>
                      <Btn size="xs" variant="ghost" icon={<Icons.Edit size={12} />}>Bearbeiten</Btn>
                    </div>
                  </div>
                  <textarea
                    defaultValue={GENERATED_TEXT.linkedin}
                    style={{
                      width: '100%', background: 'rgba(255,255,255,0.03)',
                      border: '1px solid var(--border)', borderRadius: 10,
                      padding: 14, color: 'var(--text)', fontSize: 13, lineHeight: 1.7,
                      outline: 'none', minHeight: 260, marginBottom: 12,
                    }}
                  />
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
                    {['#SocialMediaMarketing', '#B2BMarketing', '#ContentStrategy', '#AIMarketing', '#GrowthHacking'].map(h => (
                      <span key={h} style={{ fontSize: 11.5, color: 'var(--blue)', background: 'var(--blue-dim)', padding: '3px 8px', borderRadius: 6 }}>{h}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <div style={{ flex: 1, background: 'rgba(255,255,255,0.03)', borderRadius: 10, padding: '10px 14px', border: '1px solid var(--border)' }}>
                      <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 3 }}>BESTE SENDEZEIT</div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--green)' }}>Di–Do, 9–11 Uhr EST</div>
                    </div>
                    <div style={{ flex: 1, background: 'rgba(255,255,255,0.03)', borderRadius: 10, padding: '10px 14px', border: '1px solid var(--border)' }}>
                      <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 3 }}>ZEICHEN</div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>847 <span style={{ fontSize: 11, color: 'var(--text3)' }}>/ 3000</span></div>
                    </div>
                    <Btn variant="primary" size="sm" icon={<Icons.Calendar size={13} />}>Einplanen</Btn>
                  </div>
                </div>

                {/* Image panel */}
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', marginBottom: 10 }}>🖼 KI-BILD (DALL-E 3)</div>
                  <ImageBox platform="linkedin" />
                </div>
              </div>
            )}

            {/* ── INSTAGRAM TAB ── */}
            {tab === 'instagram' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 20 }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', marginBottom: 8 }}>CAPTION</div>
                  <textarea
                    defaultValue={GENERATED_TEXT.instagram}
                    style={{
                      width: '100%', background: 'rgba(255,255,255,0.03)',
                      border: '1px solid var(--border)', borderRadius: 10,
                      padding: 12, color: 'var(--text)', fontSize: 13, lineHeight: 1.65,
                      outline: 'none', minHeight: 130, marginBottom: 14,
                    }}
                  />
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', marginBottom: 8 }}>STORY SLIDES (3)</div>
                  <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
                    {GENERATED_TEXT.story.map(s => (
                      <div key={s.slide} style={{
                        flex: 1, aspectRatio: '9/16', borderRadius: 12,
                        background: `linear-gradient(160deg, ${s.bg}dd, ${s.bg}88)`,
                        border: `1px solid ${s.bg}66`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        padding: 14, textAlign: 'center',
                      }}>
                        <div>
                          <div style={{ fontSize: 9, fontWeight: 700, color: 'rgba(255,255,255,0.6)', marginBottom: 6 }}>SLIDE {s.slide}</div>
                          <div style={{ fontSize: 12.5, fontWeight: 600, color: '#fff', lineHeight: 1.5, whiteSpace: 'pre-line' }}>{s.text}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <Btn size="sm" variant="secondary" icon={<Icons.Copy size={12} />} onClick={() => copy('ig', GENERATED_TEXT.instagram)}>Caption kopieren</Btn>
                    <Btn size="sm" variant="primary" icon={<Icons.Calendar size={13} />}>Einplanen</Btn>
                  </div>
                </div>

                {/* Instagram image */}
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', marginBottom: 10 }}>🖼 POST-BILD (DALL-E 3)</div>
                  <ImageBox platform="instagram" />
                </div>
              </div>
            )}

            {/* ── REEL TAB ── */}
            {tab === 'reel' && (
              <div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
                  {/* Script */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div>
                      <div style={{ fontSize: 11, color: 'var(--red)', fontWeight: 700, marginBottom: 6 }}>🪝 HOOK (erste 3 Sekunden)</div>
                      <div style={{ padding: '10px 14px', borderRadius: 10, background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', fontSize: 13, lineHeight: 1.6 }}>
                        {GENERATED_TEXT.reel.hook}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: 11, color: 'var(--purple-light)', fontWeight: 700, marginBottom: 6 }}>📝 VOLLSTÄNDIGES SKRIPT (30–60s)</div>
                      <textarea
                        defaultValue={GENERATED_TEXT.reel.script}
                        style={{
                          width: '100%', background: 'rgba(255,255,255,0.03)',
                          border: '1px solid var(--border)', borderRadius: 10,
                          padding: 12, color: 'var(--text)', fontSize: 12.5, lineHeight: 1.7,
                          outline: 'none', minHeight: 180,
                        }}
                      />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <div style={{ padding: '10px 14px', borderRadius: 10, background: 'var(--green-dim)', border: '1px solid rgba(16,185,129,0.3)', fontSize: 12 }}>
                        <div style={{ fontSize: 10, color: 'var(--green)', fontWeight: 700, marginBottom: 4 }}>📣 CALL TO ACTION</div>
                        {GENERATED_TEXT.reel.cta}
                      </div>
                      <div style={{ padding: '10px 14px', borderRadius: 10, background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', fontSize: 12 }}>
                        <div style={{ fontSize: 10, color: 'var(--amber)', fontWeight: 700, marginBottom: 4 }}>🎵 MUSIK-MOOD</div>
                        {GENERATED_TEXT.reel.music}
                      </div>
                    </div>
                  </div>

                  {/* Storyboard */}
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', marginBottom: 10 }}>🎬 VISUELLES STORYBOARD</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
                      {GENERATED_TEXT.reel.scenes.map((scene, i) => (
                        <div key={i} style={{
                          display: 'flex', gap: 12, alignItems: 'flex-start',
                          padding: '10px 12px', borderRadius: 10,
                          background: 'rgba(255,255,255,0.03)',
                          border: `1px solid ${scene.color}33`,
                        }}>
                          {/* Frame thumbnail */}
                          <div style={{
                            width: 52, height: 36, borderRadius: 6, flexShrink: 0,
                            background: `linear-gradient(135deg, ${scene.color}44, ${scene.color}22)`,
                            border: `1px solid ${scene.color}55`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 16,
                          }}>
                            {['🪝', '🎤', '📊', '💡', '📈', '📣'][i]}
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                              <span style={{ fontSize: 10, fontWeight: 700, color: scene.color, background: `${scene.color}22`, padding: '1px 6px', borderRadius: 4 }}>{scene.time}</span>
                              <span style={{ fontSize: 12.5, fontWeight: 700 }}>{scene.label}</span>
                            </div>
                            <div style={{ fontSize: 12, color: 'var(--text2)' }}>{scene.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Text overlays list */}
                    <div style={{ fontSize: 11, color: 'var(--blue)', fontWeight: 700, marginBottom: 6 }}>✏️ TEXT-OVERLAYS</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {GENERATED_TEXT.reel.overlays.map((o, i) => (
                        <span key={i} style={{
                          fontSize: 11.5, padding: '4px 10px', borderRadius: 6,
                          background: 'var(--blue-dim)', color: 'var(--blue)',
                          border: '1px solid rgba(59,130,246,0.2)',
                        }}>{o}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Reel cover image */}
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', marginBottom: 12 }}>🖼 REEL COVER / THUMBNAIL (DALL-E 3)</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 16, alignItems: 'start' }}>
                    <ImageBox platform="reel" />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      <div style={{ padding: '12px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
                        <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 4 }}>💡 TIPP</div>
                        <div style={{ fontSize: 12.5, color: 'var(--text2)', lineHeight: 1.6 }}>
                          Das Cover-Bild wird als erstes Frame deines Reels angezeigt. Ein starkes Thumbnail erhöht die Click-Rate um bis zu 40%.
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <Btn size="sm" variant="secondary" icon={<Icons.Download size={13} />}>Skript als PDF</Btn>
                        <Btn size="sm" variant="primary" icon={<Icons.Calendar size={13} />}>Einplanen</Btn>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>
      )}

      {/* History */}
      <Card style={{ padding: 18 }}>
        <SectionHeader title="Generierungsverlauf" subtitle="Letzte 10 generierte Inhalte" />
        {HISTORY.map((h, i) => (
          <div key={h.id} className="hover-row" style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '10px 6px',
            borderBottom: i < HISTORY.length - 1 ? '1px solid var(--border)' : 'none',
          }}>
            <PlatformPill platform={h.platform} />
            <span style={{ flex: 1, fontSize: 13 }}>{h.topic}</span>
            <Badge variant="default">{h.tone}</Badge>
            <span style={{ fontSize: 12, color: 'var(--text3)', minWidth: 90, textAlign: 'right' }}>{h.date}</span>
            <Btn size="xs" variant="secondary">Wiederverwenden</Btn>
          </div>
        ))}
      </Card>
    </div>
  );
};

Object.assign(window, { ContentGenerator });
