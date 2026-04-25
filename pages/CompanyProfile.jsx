const { useState, useRef } = React;

const TONES = ['Professional', 'Casual', 'Inspirational', 'Promotional', 'Educational'];
const SERVICES = ['SaaS Platform', 'AI Content Tools', 'Social Media Automation', 'Analytics Dashboard'];
const KEY_MESSAGES = ['AI-first approach', 'Time-saving automation', 'Data-driven insights', 'Enterprise-ready'];
const COMPETITORS = ['Hootsuite', 'Buffer', 'SocialBee', 'Sprout Social'];
const BRAND_COLORS = ['#7c3aed', '#3b82f6', '#10b981', '#f59e0b'];

const UPLOADED_FILES = [
  { name: 'Company_Brochure_2025.pdf', size: '2.4 MB', status: 'processed', date: 'Apr 22, 2026' },
  { name: 'Product_Catalog_Q1.pdf', size: '5.1 MB', status: 'processed', date: 'Apr 20, 2026' },
  { name: 'About_Us_Deck.pdf', size: '1.8 MB', status: 'analyzing', date: 'Apr 25, 2026' },
];

const CompanyProfile = ({ addToast }) => {
  const [url, setUrl] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [tone, setTone] = useState('Professional');
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState(UPLOADED_FILES);
  const [newTag, setNewTag] = useState('');
  const [tags, setTags] = useState(KEY_MESSAGES);
  const [regen, setRegen] = useState(false);
  const fileRef = useRef();

  const analyze = () => {
    if (!url) return;
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      addToast('Website analyzed! Profile updated.', 'success');
    }, 2000);
  };

  const dropFile = (e) => {
    e.preventDefault();
    setDragging(false);
    addToast('File uploaded and processing…', 'info');
    setFiles(f => [{ name: 'New_Document.pdf', size: '1.2 MB', status: 'analyzing', date: 'Apr 26, 2026' }, ...f]);
  };

  const addTag = (e) => {
    if (e.key === 'Enter' && newTag.trim()) {
      setTags(t => [...t, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (t) => setTags(ts => ts.filter(x => x !== t));

  const regenerate = () => {
    setRegen(true);
    setTimeout(() => { setRegen(false); addToast('Brand profile regenerated!', 'success'); }, 2200);
  };

  return (
    <div className="fade-in" style={{ padding: 24, overflowY: 'auto', height: '100%' }}>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, fontFamily: "'Plus Jakarta Sans',sans-serif", marginBottom: 4 }}>Company Profile & Brand Voice</h2>
        <p style={{ color: 'var(--text2)', fontSize: 14 }}>Train the AI on your brand — upload documents and provide your website to auto-extract your company profile.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 16 }}>
        {/* Left — Data Sources */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Upload zone */}
          <Card style={{ padding: 18 }}>
            <SectionHeader title="Data Sources" subtitle="Upload documents to train your brand AI" />

            <div
              onDragOver={e => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={dropFile}
              onClick={() => fileRef.current?.click()}
              style={{
                border: `2px dashed ${dragging ? 'var(--purple)' : 'var(--border2)'}`,
                borderRadius: 12, padding: 28, textAlign: 'center',
                cursor: 'pointer', transition: 'all 0.2s',
                background: dragging ? 'var(--purple-dim)' : 'rgba(255,255,255,0.02)',
                marginBottom: 14,
              }}
            >
              <input ref={fileRef} type="file" style={{ display: 'none' }} accept=".pdf" onChange={() => dropFile({ preventDefault: () => {} })} />
              <div style={{ marginBottom: 10, color: dragging ? 'var(--purple-light)' : 'var(--text3)' }}>
                <Icons.Upload size={28} />
              </div>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>
                {dragging ? 'Drop to upload' : 'Drag & drop PDF files here'}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text3)' }}>Brochures, catalogs, about-us docs, presentations</div>
              <Btn size="sm" variant="secondary" style={{ marginTop: 12 }}>Browse Files</Btn>
            </div>

            {/* Website URL */}
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', marginBottom: 8 }}>WEBSITE URL</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <Input
                  placeholder="https://yourcompany.com"
                  value={url} onChange={e => setUrl(e.target.value)}
                  prefix={<Icons.Globe size={14} />}
                  style={{ flex: 1 }}
                />
                <Btn size="sm" variant="primary" onClick={analyze} disabled={analyzing}>
                  {analyzing ? '…' : 'Analyze'}
                </Btn>
              </div>
            </div>

            {/* Files list */}
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', marginBottom: 8 }}>UPLOADED FILES</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {files.map((f, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '8px 12px', borderRadius: 8,
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border)',
                  }}>
                    <Icons.FileText size={16} color="var(--text3)" />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12.5, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{f.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--text3)' }}>{f.size} · {f.date}</div>
                    </div>
                    <Badge variant={f.status === 'processed' ? 'green' : 'amber'}>
                      {f.status === 'processed' ? '✓ Processed' : '⟳ Analyzing'}
                    </Badge>
                    <button onClick={() => setFiles(fs => fs.filter((_, j) => j !== i))}
                      style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer' }}>
                      <Icons.X size={13} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Right — Profile */}
        <Card style={{ padding: 18 }}>
          <SectionHeader
            title="Extracted Company Profile"
            subtitle="Auto-populated from your documents and website"
            action={<Badge variant="green">● Live</Badge>}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Basic info */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 5 }}>COMPANY NAME</div>
                <Input value="Acme Corporation" onChange={() => {}} />
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 5 }}>INDUSTRY</div>
                <Input value="SaaS / Marketing Technology" onChange={() => {}} />
              </div>
            </div>

            {/* Services */}
            <div>
              <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 5 }}>PRODUCTS & SERVICES</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {SERVICES.map(s => (
                  <Badge key={s} variant="blue">{s}</Badge>
                ))}
              </div>
            </div>

            {/* Brand Tone */}
            <div>
              <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 8 }}>BRAND TONE</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {TONES.map(t => (
                  <button key={t} onClick={() => setTone(t)} style={{
                    padding: '6px 14px', borderRadius: 20, fontSize: 12.5, fontWeight: 600,
                    background: tone === t ? 'var(--purple)' : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${tone === t ? 'var(--purple-light)' : 'var(--border)'}`,
                    color: tone === t ? '#fff' : 'var(--text2)',
                    cursor: 'pointer', transition: 'all 0.15s',
                    boxShadow: tone === t ? '0 0 12px rgba(124,58,237,0.3)' : 'none',
                  }}>{t}</button>
                ))}
              </div>
            </div>

            {/* Key messages */}
            <div>
              <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 8 }}>KEY MESSAGES</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
                {tags.map(t => (
                  <span key={t} style={{
                    display: 'inline-flex', alignItems: 'center', gap: 5,
                    padding: '4px 10px', borderRadius: 20,
                    background: 'rgba(124,58,237,0.12)',
                    border: '1px solid rgba(124,58,237,0.3)',
                    fontSize: 12, color: 'var(--purple-light)',
                  }}>
                    {t}
                    <button onClick={() => removeTag(t)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text3)', padding: 0, display: 'flex' }}>
                      <Icons.X size={10} />
                    </button>
                  </span>
                ))}
              </div>
              <input
                value={newTag} onChange={e => setNewTag(e.target.value)} onKeyDown={addTag}
                placeholder="Add message… (press Enter)"
                style={{
                  background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
                  borderRadius: 8, padding: '7px 10px', color: 'var(--text)', fontSize: 13,
                  outline: 'none', width: '100%',
                }}
              />
            </div>

            {/* Target audience */}
            <div>
              <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 5 }}>TARGET AUDIENCE</div>
              <textarea
                defaultValue="Marketing managers, social media specialists, and growth teams at mid-market B2B SaaS companies with 50–500 employees."
                style={{
                  width: '100%', background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--border)', borderRadius: 8,
                  padding: '9px 12px', color: 'var(--text)', fontSize: 13,
                  outline: 'none', minHeight: 60,
                }}
              />
            </div>

            {/* Brand colors */}
            <div>
              <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 8 }}>BRAND COLORS</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {BRAND_COLORS.map(c => (
                  <div key={c} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: c, border: '2px solid rgba(255,255,255,0.15)', cursor: 'pointer' }} />
                    <span style={{ fontSize: 10, color: 'var(--text3)', fontFamily: 'monospace' }}>{c}</span>
                  </div>
                ))}
                <div style={{ width: 32, height: 32, borderRadius: 8, border: '2px dashed var(--border2)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text3)' }}>
                  <Icons.Plus size={14} />
                </div>
              </div>
            </div>

            {/* Competitors */}
            <div>
              <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 8 }}>COMPETITORS</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {COMPETITORS.map(c => <Badge key={c} variant="default">{c}</Badge>)}
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Footer action */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 16, padding: '14px 18px', background: 'var(--card)', borderRadius: 12, border: '1px solid var(--border)' }}>
        <span style={{ fontSize: 12.5, color: 'var(--text3)' }}>Last updated: Apr 25, 2026 at 3:42 PM</span>
        <Btn variant="primary" onClick={regenerate} disabled={regen} icon={<Icons.RefreshCw size={15} style={{ animation: regen ? 'spin 1s linear infinite' : 'none' }} />}>
          {regen ? 'Regenerating…' : 'Regenerate Profile'}
        </Btn>
      </div>
    </div>
  );
};

Object.assign(window, { CompanyProfile });
