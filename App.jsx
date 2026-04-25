const { useState, useEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentColor": "#7c3aed",
  "sidebarCollapsed": false,
  "compactMode": false
}/*EDITMODE-END*/;

const App = () => {
  const [page, setPage] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(TWEAK_DEFAULTS.sidebarCollapsed);
  const [darkMode, setDarkMode] = useState(true);
  const [toasts, setToasts] = useState([]);
  const [tweaksVisible, setTweaksVisible] = useState(false);
  const [tweaks, setTweaks] = useState(TWEAK_DEFAULTS);

  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(t => [...t, { id, message, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  };

  // Tweaks panel protocol
  useEffect(() => {
    const handler = (e) => {
      if (e.data?.type === '__activate_edit_mode') setTweaksVisible(true);
      if (e.data?.type === '__deactivate_edit_mode') setTweaksVisible(false);
    };
    window.addEventListener('message', handler);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', handler);
  }, []);

  const setTweak = (key, value) => {
    const next = { ...tweaks, [key]: value };
    setTweaks(next);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: next }, '*');
    // Apply accent color
    if (key === 'accentColor') {
      document.documentElement.style.setProperty('--purple', value);
    }
  };

  useEffect(() => {
    document.documentElement.style.setProperty('--purple', tweaks.accentColor);
  }, []);

  const PAGE_MAP = {
    dashboard: Dashboard,
    generator: ContentGenerator,
    calendar: CalendarPage,
    scheduled: ScheduledPosts,
    analytics: Analytics,
    accounts: SocialAccounts,
    profile: CompanyProfile,
    automation: Automation,
    settings: Settings,
  };

  const PageComponent = PAGE_MAP[page] || Dashboard;

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--bg)' }}>
      <Sidebar
        active={page}
        onNav={setPage}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(c => !c)}
      />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        <Header
          page={page}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode(d => !d)}
          addToast={addToast}
        />
        <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
          <PageComponent onNav={setPage} addToast={addToast} />
        </div>
      </div>

      <ToastContainer toasts={toasts} />

      {/* Tweaks Panel */}
      {tweaksVisible && (
        <div style={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 9998,
          background: '#1a1a2e', border: '1px solid var(--border2)',
          borderRadius: 14, padding: 20, width: 260,
          boxShadow: '0 12px 48px rgba(0,0,0,0.6)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <span style={{ fontWeight: 700, fontSize: 14, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>⚙ Tweaks</span>
            <button onClick={() => {
              setTweaksVisible(false);
              window.parent.postMessage({ type: '__edit_mode_dismissed' }, '*');
            }} style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer' }}>
              <Icons.X size={15} />
            </button>
          </div>

          {/* Accent color */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 8 }}>ACCENT COLOR</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['#7c3aed', '#2563eb', '#059669', '#db2777', '#d97706'].map(c => (
                <div key={c} onClick={() => setTweak('accentColor', c)} style={{
                  width: 28, height: 28, borderRadius: 8, background: c, cursor: 'pointer',
                  border: tweaks.accentColor === c ? '2px solid #fff' : '2px solid transparent',
                  transition: 'transform 0.15s', boxShadow: tweaks.accentColor === c ? `0 0 10px ${c}88` : 'none',
                }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.15)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                />
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 8 }}>SIDEBAR</div>
            <Toggle
              checked={sidebarCollapsed}
              onChange={(v) => { setSidebarCollapsed(v); setTweak('sidebarCollapsed', v); }}
              label="Collapsed mode"
            />
          </div>

          {/* Quick nav */}
          <div>
            <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600, marginBottom: 8 }}>QUICK NAVIGATE</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {[
                { id: 'dashboard', label: 'Dashboard' },
                { id: 'generator', label: 'Content Generator' },
                { id: 'calendar', label: 'Calendar' },
                { id: 'analytics', label: 'Analytics' },
              ].map(p => (
                <button key={p.id} onClick={() => { setPage(p.id); }} style={{
                  background: page === p.id ? 'var(--purple-dim)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${page === p.id ? 'rgba(124,58,237,0.4)' : 'var(--border)'}`,
                  borderRadius: 8, padding: '6px 12px', color: page === p.id ? 'var(--purple-light)' : 'var(--text2)',
                  cursor: 'pointer', fontSize: 12.5, textAlign: 'left', fontFamily: "'DM Sans',sans-serif",
                  transition: 'all 0.15s',
                }}>{p.label}</button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
