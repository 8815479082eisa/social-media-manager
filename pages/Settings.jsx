const { useState } = React;

const Settings = ({ addToast }) => {
  const [tab, setTab] = useState('profile');
  const [notifs, setNotifs] = useState({ publish: true, automation: true, weekly: true, browser: false });
  const [autoApprove, setAutoApprove] = useState(false);
  const [reviewTime, setReviewTime] = useState(30);
  const [defaultTone, setDefaultTone] = useState('Professional');
  const [timezone, setTimezone] = useState('America/New_York');
  const [apiKeys, setApiKeys] = useState({ openai: 'sk-••••••••••••••••••••••••', anthropic: '', serp: 'sk-••••••••••••' });
  const [showKey, setShowKey] = useState({});

  const TABS = ['Profile', 'Notifications', 'API Keys', 'Billing', 'Team Members'];

  const save = () => addToast('Settings saved successfully!', 'success');

  return (
    <div className="fade-in" style={{ padding: 24, overflowY: 'auto', height: '100%' }}>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, fontFamily: "'Plus Jakarta Sans',sans-serif", marginBottom: 4 }}>Settings</h2>
        <p style={{ color: 'var(--text2)', fontSize: 14 }}>Manage your account, preferences, and integrations.</p>
      </div>

      {/* Tab bar */}
      <div style={{ display: 'flex', gap: 2, marginBottom: 20, borderBottom: '1px solid var(--border)', paddingBottom: 0 }}>
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t.toLowerCase().replace(' ', '_'))} style={{
            padding: '9px 18px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
            background: 'none', border: 'none', color: tab === t.toLowerCase().replace(' ', '_') ? 'var(--purple-light)' : 'var(--text2)',
            borderBottom: `2px solid ${tab === t.toLowerCase().replace(' ', '_') ? 'var(--purple-light)' : 'transparent'}`,
            marginBottom: -1, transition: 'all 0.15s', fontFamily: "'DM Sans',sans-serif",
          }}>{t}</button>
        ))}
      </div>

      {/* Profile tab */}
      {tab === 'profile' && (
        <div className="fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <Card style={{ padding: 20 }}>
            <SectionHeader title="Personal Information" />
            {/* Avatar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
              <div style={{ position: 'relative' }}>
                <div style={{
                  width: 72, height: 72, borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--purple), var(--blue))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 28, fontWeight: 700, color: '#fff',
                  boxShadow: '0 0 20px rgba(124,58,237,0.4)',
                }}>A</div>
                <div style={{
                  position: 'absolute', bottom: 0, right: 0, width: 22, height: 22, borderRadius: '50%',
                  background: 'var(--purple)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '2px solid var(--card)', cursor: 'pointer',
                }}>
                  <Icons.Edit size={11} color="#fff" />
                </div>
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>Alex Morgan</div>
                <div style={{ fontSize: 13, color: 'var(--text3)' }}>alex@acmecorp.com</div>
                <Btn size="xs" variant="secondary" style={{ marginTop: 6 }}>Upload Photo</Btn>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 5 }}>FIRST NAME</div>
                  <Input value="Alex" onChange={() => {}} />
                </div>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 5 }}>LAST NAME</div>
                  <Input value="Morgan" onChange={() => {}} />
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 5 }}>EMAIL</div>
                <Input value="alex@acmecorp.com" type="email" onChange={() => {}} />
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 5 }}>COMPANY NAME</div>
                <Input value="Acme Corporation" onChange={() => {}} />
              </div>
            </div>
          </Card>

          <Card style={{ padding: 20 }}>
            <SectionHeader title="Preferences" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 5 }}>TIMEZONE</div>
                <Select value={timezone} onChange={setTimezone} options={[
                  { value: 'America/New_York', label: 'Eastern Time (UTC-5)' },
                  { value: 'America/Chicago', label: 'Central Time (UTC-6)' },
                  { value: 'America/Los_Angeles', label: 'Pacific Time (UTC-8)' },
                  { value: 'Europe/London', label: 'London (UTC+0)' },
                  { value: 'Europe/Paris', label: 'Paris (UTC+1)' },
                  { value: 'Asia/Tokyo', label: 'Tokyo (UTC+9)' },
                ]} style={{ width: '100%' }} />
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 5 }}>LANGUAGE</div>
                <Select value="English" onChange={() => {}} options={['English', 'Spanish', 'French', 'German', 'Japanese']} style={{ width: '100%' }} />
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 8 }}>DEFAULT POSTING TIMES</div>
                {['Facebook', 'Instagram', 'LinkedIn'].map(p => (
                  <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <span style={{ fontSize: 13, minWidth: 80, color: 'var(--text2)' }}>{p}</span>
                    <input type="time" defaultValue={p === 'LinkedIn' ? '09:00' : p === 'Instagram' ? '17:30' : '12:00'}
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', borderRadius: 8, padding: '6px 10px', color: 'var(--text)', fontSize: 13, outline: 'none', fontFamily: "'DM Sans',sans-serif" }} />
                  </div>
                ))}
              </div>
              <Btn variant="primary" onClick={save}>Save Preferences</Btn>
            </div>
          </Card>
        </div>
      )}

      {/* Notifications tab */}
      {tab === 'notifications' && (
        <div className="fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <Card style={{ padding: 20 }}>
            <SectionHeader title="Email Notifications" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { key: 'publish', label: 'Post published', desc: 'Get notified when a post goes live' },
                { key: 'automation', label: 'Automation runs', desc: 'Email when an automation rule executes' },
                { key: 'weekly', label: 'Weekly performance report', desc: 'Sunday summary of your analytics' },
              ].map(n => (
                <div key={n.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{n.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>{n.desc}</div>
                  </div>
                  <Toggle checked={notifs[n.key]} onChange={v => setNotifs(x => ({ ...x, [n.key]: v }))} />
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>Browser notifications</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>Real-time push notifications in browser</div>
                </div>
                <Toggle checked={notifs.browser} onChange={v => setNotifs(x => ({ ...x, browser: v }))} />
              </div>
            </div>
          </Card>

          <Card style={{ padding: 20 }}>
            <SectionHeader title="Automation Settings" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 8 }}>DEFAULT CONTENT TONE</div>
                <Select value={defaultTone} onChange={setDefaultTone} options={['Professional', 'Casual', 'Inspirational', 'Promotional', 'Educational']} style={{ width: '100%' }} />
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 6 }}>MINIMUM REVIEW TIME (MINUTES)</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <input type="range" min={0} max={120} step={10} value={reviewTime} onChange={e => setReviewTime(+e.target.value)}
                    style={{ flex: 1, accentColor: 'var(--purple)' }} />
                  <span style={{ fontSize: 13, fontWeight: 700, minWidth: 40 }}>{reviewTime}m</span>
                </div>
              </div>
              <div style={{
                padding: '14px 16px', borderRadius: 10,
                background: autoApprove ? 'rgba(239,68,68,0.1)' : 'rgba(255,255,255,0.03)',
                border: `1px solid ${autoApprove ? 'rgba(239,68,68,0.4)' : 'var(--border)'}`,
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: autoApprove ? 8 : 0 }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>Auto-approve generated content</div>
                    <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>Posts without manual review</div>
                  </div>
                  <Toggle checked={autoApprove} onChange={setAutoApprove} />
                </div>
                {autoApprove && (
                  <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginTop: 8, padding: '8px 10px', borderRadius: 8, background: 'rgba(239,68,68,0.1)' }}>
                    <span style={{ color: 'var(--red)', fontSize: 14 }}>⚠️</span>
                    <span style={{ fontSize: 11.5, color: 'var(--red)', lineHeight: 1.5 }}>Warning: AI-generated content will be published without review. Use with caution.</span>
                  </div>
                )}
              </div>
              <Btn variant="primary" onClick={save}>Save Automation Settings</Btn>
            </div>
          </Card>
        </div>
      )}

      {/* API Keys tab */}
      {tab === 'api_keys' && (
        <div className="fade-in" style={{ maxWidth: 680 }}>
          <Card style={{ padding: 20 }}>
            <SectionHeader title="API Keys" subtitle="Connect AI and search services to power your content generation" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { key: 'openai', label: 'OpenAI API Key', placeholder: 'sk-...', link: 'platform.openai.com', status: true },
                { key: 'anthropic', label: 'Anthropic API Key', placeholder: 'sk-ant-...', link: 'console.anthropic.com', status: false },
                { key: 'serp', label: 'SerpAPI Key (News Search)', placeholder: 'Your SerpAPI key', link: 'serpapi.com', status: true },
              ].map(k => (
                <div key={k.key} style={{ padding: '14px 16px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{k.label}</div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <Badge variant={k.status ? 'green' : 'default'}>{k.status ? '● Connected' : '○ Not set'}</Badge>
                      <a href={`https://${k.link}`} target="_blank" style={{ fontSize: 11, color: 'var(--blue)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 3 }}>
                        <Icons.Link size={11} /> {k.link}
                      </a>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input
                      type={showKey[k.key] ? 'text' : 'password'}
                      value={apiKeys[k.key]} placeholder={k.placeholder}
                      onChange={e => setApiKeys(a => ({ ...a, [k.key]: e.target.value }))}
                      style={{
                        flex: 1, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
                        borderRadius: 8, padding: '8px 12px', color: 'var(--text)', fontSize: 13,
                        outline: 'none', fontFamily: 'monospace',
                      }}
                    />
                    <Btn size="sm" variant="ghost" onClick={() => setShowKey(s => ({ ...s, [k.key]: !s[k.key] }))}>
                      <Icons.Eye size={14} />
                    </Btn>
                    <Btn size="sm" variant="secondary" onClick={() => addToast(`${k.label} saved!`, 'success')}>Save</Btn>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Billing tab */}
      {tab === 'billing' && (
        <div className="fade-in" style={{ maxWidth: 680 }}>
          <Card style={{ padding: 20, marginBottom: 16, border: '1px solid rgba(124,58,237,0.3)', boxShadow: '0 0 24px rgba(124,58,237,0.08)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <div>
                <Badge variant="purple" size="md">✦ Pro Plan</Badge>
                <div style={{ fontSize: 28, fontWeight: 800, fontFamily: "'Plus Jakarta Sans',sans-serif", marginTop: 8 }}>$79<span style={{ fontSize: 15, fontWeight: 400, color: 'var(--text2)' }}>/month</span></div>
              </div>
              <Btn variant="secondary" size="sm">Upgrade to Business</Btn>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
              {[
                { label: 'Posts this month', value: '124 / 500' },
                { label: 'AI generations', value: '89 / 200' },
                { label: 'Connected accounts', value: '2 / 5' },
              ].map(s => (
                <div key={s.label} style={{ padding: '10px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 4 }}>{s.label}</div>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>{s.value}</div>
                </div>
              ))}
            </div>
          </Card>
          <Card style={{ padding: 20 }}>
            <SectionHeader title="Billing History" />
            {['Apr 2026', 'Mar 2026', 'Feb 2026'].map((m, i) => (
              <div key={m} className="hover-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 6px', borderBottom: i < 2 ? '1px solid var(--border)' : 'none' }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{m} — Pro Plan</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)' }}>1st of month</div>
                </div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span style={{ fontSize: 15, fontWeight: 700 }}>$79.00</span>
                  <Badge variant="green">Paid</Badge>
                  <Btn size="xs" variant="ghost" icon={<Icons.Download size={12} />}>Invoice</Btn>
                </div>
              </div>
            ))}
          </Card>
        </div>
      )}

      {/* Team Members tab */}
      {tab === 'team_members' && (
        <div className="fade-in" style={{ maxWidth: 680 }}>
          <Card style={{ padding: 20 }}>
            <SectionHeader title="Team Members" action={<Btn size="sm" variant="primary" icon={<Icons.Plus size={13} />}>Invite Member</Btn>} />
            {[
              { name: 'Alex Morgan', email: 'alex@acmecorp.com', role: 'Admin', avatar: 'A', status: 'active' },
              { name: 'Jamie Chen', email: 'jamie@acmecorp.com', role: 'Editor', avatar: 'J', status: 'active' },
              { name: 'Sam Rivera', email: 'sam@acmecorp.com', role: 'Viewer', avatar: 'S', status: 'pending' },
            ].map((m, i) => (
              <div key={m.email} className="hover-row" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 6px', borderBottom: i < 2 ? '1px solid var(--border)' : 'none' }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--purple), var(--blue))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 14, fontWeight: 700, color: '#fff',
                }}>{m.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{m.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)' }}>{m.email}</div>
                </div>
                <Badge variant={m.role === 'Admin' ? 'purple' : 'blue'}>{m.role}</Badge>
                <Badge variant={m.status === 'active' ? 'green' : 'amber'}>{m.status}</Badge>
                <button style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--red)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text3)'}>
                  <Icons.Trash size={14} />
                </button>
              </div>
            ))}
          </Card>
        </div>
      )}
    </div>
  );
};

Object.assign(window, { Settings });
