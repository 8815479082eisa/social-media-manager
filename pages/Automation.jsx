const { useState } = React;

const RULES = [
  { id: 1, name: 'Monday Morning Boost', trigger: 'Every Monday at 9:00 AM', platforms: ['linkedin', 'facebook'], lastRun: 'Apr 21, 2026', nextRun: 'Apr 28, 2026', status: true, action: 'Generate post + Auto-publish' },
  { id: 2, name: 'Daily Industry Digest', trigger: 'Every day at 8:00 AM', platforms: ['linkedin'], lastRun: 'Apr 25, 2026', nextRun: 'Apr 26, 2026', status: true, action: 'Generate from news + Save draft' },
  { id: 3, name: 'New PDF Auto-Extract', trigger: 'When PDF is uploaded', platforms: ['instagram', 'linkedin'], lastRun: 'Apr 22, 2026', nextRun: 'On trigger', status: false, action: 'Extract content + Generate 3 posts' },
  { id: 4, name: 'Weekly Engagement Report', trigger: 'Every Sunday at 6:00 PM', platforms: ['facebook', 'instagram', 'linkedin'], lastRun: 'Apr 19, 2026', nextRun: 'Apr 26, 2026', status: true, action: 'Send email report' },
];

const RUN_HISTORY = [
  { id: 1, rule: 'Monday Morning Boost', status: 'success', time: 'Apr 21, 9:00 AM', posts: 2, detail: 'Published to LinkedIn & Facebook' },
  { id: 2, rule: 'Daily Industry Digest', status: 'success', time: 'Apr 25, 8:00 AM', posts: 1, detail: 'Saved draft for LinkedIn' },
  { id: 3, rule: 'Daily Industry Digest', status: 'success', time: 'Apr 24, 8:00 AM', posts: 1, detail: 'Saved draft for LinkedIn' },
  { id: 4, rule: 'New PDF Auto-Extract', status: 'failed', time: 'Apr 22, 2:14 PM', posts: 0, detail: 'Error: PDF parsing timeout' },
  { id: 5, rule: 'Monday Morning Boost', status: 'success', time: 'Apr 14, 9:00 AM', posts: 2, detail: 'Published to LinkedIn & Facebook' },
  { id: 6, rule: 'Weekly Engagement Report', status: 'success', time: 'Apr 19, 6:00 PM', posts: 0, detail: 'Report emailed to alex@acme.com' },
];

const TRIGGERS = ['Every Monday at 9am', 'Every X days', 'When new PDF is uploaded', 'Manually triggered'];
const ACTIONS = ['Generate post using AI', 'Post to selected platforms', 'Save as draft for review', 'Send email notification'];

const Automation = ({ addToast }) => {
  const [rules, setRules] = useState(RULES);
  const [showBuilder, setShowBuilder] = useState(false);
  const [newRule, setNewRule] = useState({ name: '', trigger: TRIGGERS[0], action: ACTIONS[0], platforms: [] });

  const toggleRule = (id) => {
    setRules(r => r.map(rule => rule.id === id ? { ...rule, status: !rule.status } : rule));
  };

  const deleteRule = (id) => {
    setRules(r => r.filter(rule => rule.id !== id));
    addToast('Automation rule deleted.', 'info');
  };

  const saveRule = () => {
    if (!newRule.name) { addToast('Please enter a rule name.', 'error'); return; }
    setRules(r => [...r, { ...newRule, id: Date.now(), lastRun: 'Never', nextRun: 'Pending', status: true }]);
    setShowBuilder(false);
    setNewRule({ name: '', trigger: TRIGGERS[0], action: ACTIONS[0], platforms: [] });
    addToast('Automation rule created!', 'success');
  };

  const togglePlatform = (p) => {
    setNewRule(r => ({
      ...r,
      platforms: r.platforms.includes(p) ? r.platforms.filter(x => x !== p) : [...r.platforms, p],
    }));
  };

  return (
    <div className="fade-in" style={{ padding: 24, overflowY: 'auto', height: '100%' }}>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, fontFamily: "'Plus Jakarta Sans',sans-serif", marginBottom: 4 }}>Automation & Scheduling Rules</h2>
        <p style={{ color: 'var(--text2)', fontSize: 14 }}>Set up AI-powered rules to auto-generate and publish content on a schedule.</p>
      </div>

      {/* Template cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 20 }}>
        {[
          { title: 'Weekly Auto-Post', icon: '📅', desc: 'Set a day + time + platforms → AI generates and posts automatically every week.', color: 'var(--purple)' },
          { title: 'Daily Digest', icon: '📰', desc: 'AI creates one post per day sourced from the latest industry news in your niche.', color: 'var(--blue)' },
          { title: 'Custom Rule', icon: '⚙️', desc: 'Build your own IF [trigger] THEN [action] automation with full control.', color: 'var(--green)' },
        ].map(t => (
          <Card key={t.title} style={{ padding: 18 }} onClick={() => setShowBuilder(true)}>
            <div style={{ fontSize: 24, marginBottom: 10 }}>{t.icon}</div>
            <div style={{ fontSize: 14, fontWeight: 700, fontFamily: "'Plus Jakarta Sans',sans-serif", marginBottom: 6 }}>{t.title}</div>
            <p style={{ fontSize: 12.5, color: 'var(--text2)', lineHeight: 1.55, marginBottom: 14 }}>{t.desc}</p>
            <Btn size="sm" variant="secondary" icon={<Icons.Plus size={13} />}>Create Rule</Btn>
          </Card>
        ))}
      </div>

      {/* Rule builder */}
      {showBuilder && (
        <Card style={{ padding: 20, marginBottom: 20, border: '1px solid rgba(124,58,237,0.3)', boxShadow: '0 0 20px rgba(124,58,237,0.1)' }}>
          <SectionHeader
            title="Custom Rule Builder"
            action={<button onClick={() => setShowBuilder(false)} style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer' }}><Icons.X size={16} /></button>}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14, marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 6 }}>RULE NAME</div>
              <Input placeholder="e.g. Monday Morning Boost" value={newRule.name} onChange={e => setNewRule(r => ({ ...r, name: e.target.value }))} />
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 6 }}>IF (TRIGGER)</div>
              <Select value={newRule.trigger} onChange={v => setNewRule(r => ({ ...r, trigger: v }))} options={TRIGGERS} style={{ width: '100%' }} />
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 6 }}>THEN (ACTION)</div>
              <Select value={newRule.action} onChange={v => setNewRule(r => ({ ...r, action: v }))} options={ACTIONS} style={{ width: '100%' }} />
            </div>
          </div>
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 6 }}>PLATFORMS</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {['facebook', 'instagram', 'linkedin'].map(p => (
                <label key={p} style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '6px 12px', borderRadius: 8, cursor: 'pointer',
                  background: newRule.platforms.includes(p) ? `${platformColor[p]}18` : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${newRule.platforms.includes(p) ? platformColor[p] : 'var(--border)'}`,
                  transition: 'all 0.15s', userSelect: 'none', fontSize: 13,
                }}>
                  <input type="checkbox" checked={newRule.platforms.includes(p)} onChange={() => togglePlatform(p)} style={{ display: 'none' }} />
                  <PlatformPill platform={p} /> {p.charAt(0).toUpperCase() + p.slice(1)}
                </label>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Btn variant="primary" onClick={saveRule} icon={<Icons.Check size={14} />}>Save Rule</Btn>
            <Btn variant="secondary" onClick={() => setShowBuilder(false)}>Cancel</Btn>
          </div>
        </Card>
      )}

      {/* Active rules table */}
      <Card style={{ marginBottom: 16 }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Active Automation Rules</div>
            <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>{rules.filter(r => r.status).length} of {rules.length} active</div>
          </div>
          <Btn size="sm" variant="primary" icon={<Icons.Plus size={13} />} onClick={() => setShowBuilder(true)}>New Rule</Btn>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                {['Rule Name', 'Trigger', 'Action', 'Platforms', 'Last Run', 'Next Run', 'Status', ''].map(h => (
                  <th key={h} style={{ padding: '10px 16px', fontSize: 11, fontWeight: 600, color: 'var(--text3)', textAlign: 'left', whiteSpace: 'nowrap', letterSpacing: '0.04em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rules.map((r, i) => (
                <tr key={r.id} className="hover-row" style={{ borderBottom: i < rules.length - 1 ? '1px solid var(--border)' : 'none' }}>
                  <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 600 }}>{r.name}</td>
                  <td style={{ padding: '12px 16px', fontSize: 12.5, color: 'var(--text2)', whiteSpace: 'nowrap' }}>{r.trigger}</td>
                  <td style={{ padding: '12px 16px', fontSize: 12.5, color: 'var(--text2)' }}>{r.action}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', gap: 4 }}>
                      {r.platforms.map(p => <PlatformPill key={p} platform={p} />)}
                    </div>
                  </td>
                  <td style={{ padding: '12px 16px', fontSize: 12, color: 'var(--text3)', whiteSpace: 'nowrap' }}>{r.lastRun}</td>
                  <td style={{ padding: '12px 16px', fontSize: 12, color: 'var(--text2)', whiteSpace: 'nowrap' }}>{r.nextRun}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <Toggle checked={r.status} onChange={() => toggleRule(r.id)} />
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', padding: 4 }} title="Edit"
                        onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
                        onMouseLeave={e => e.currentTarget.style.color = 'var(--text3)'}>
                        <Icons.Edit size={14} />
                      </button>
                      <button onClick={() => deleteRule(r.id)} style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', padding: 4 }} title="Delete"
                        onMouseEnter={e => e.currentTarget.style.color = 'var(--red)'}
                        onMouseLeave={e => e.currentTarget.style.color = 'var(--text3)'}>
                        <Icons.Trash size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Run History */}
      <Card>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontWeight: 700, fontSize: 14, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Run History</div>
          <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>Log of all automation executions</div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                {['Rule', 'Time', 'Posts Generated', 'Detail', 'Status'].map(h => (
                  <th key={h} style={{ padding: '10px 16px', fontSize: 11, fontWeight: 600, color: 'var(--text3)', textAlign: 'left', letterSpacing: '0.04em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RUN_HISTORY.map((r, i) => (
                <tr key={r.id} className="hover-row" style={{ borderBottom: i < RUN_HISTORY.length - 1 ? '1px solid var(--border)' : 'none' }}>
                  <td style={{ padding: '10px 16px', fontSize: 13, fontWeight: 600 }}>{r.rule}</td>
                  <td style={{ padding: '10px 16px', fontSize: 12, color: 'var(--text3)', whiteSpace: 'nowrap' }}>{r.time}</td>
                  <td style={{ padding: '10px 16px', fontSize: 13, textAlign: 'center' }}>{r.posts}</td>
                  <td style={{ padding: '10px 16px', fontSize: 12.5, color: 'var(--text2)' }}>{r.detail}</td>
                  <td style={{ padding: '10px 16px' }}>
                    <Badge variant={r.status === 'success' ? 'green' : 'red'}>
                      {r.status === 'success' ? '✓ Success' : '✕ Failed'}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

const platformColor = { facebook: '#1877F2', instagram: '#E1306C', linkedin: '#0077B5' };

Object.assign(window, { Automation });
