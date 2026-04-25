const { useState } = React;

const Header = ({ page, darkMode, onToggleDark, addToast }) => {
  const [search, setSearch] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);

  const notifs = [
    { id: 1, text: 'LinkedIn post published successfully', time: '2m ago', type: 'success' },
    { id: 2, text: 'Automation rule "Daily Digest" ran', time: '1h ago', type: 'info' },
    { id: 3, text: 'Instagram token needs refresh', time: '3h ago', type: 'warn' },
    { id: 4, text: 'Weekly analytics report ready', time: '1d ago', type: 'info' },
  ];

  const titles = {
    dashboard: 'Dashboard',
    generator: 'Content Generator',
    calendar: 'Content Calendar',
    scheduled: 'Scheduled Posts',
    analytics: 'Analytics',
    accounts: 'Social Accounts',
    profile: 'Company Profile',
    automation: 'Automation Rules',
    settings: 'Settings',
  };

  return (
    <div style={{
      height: 64, background: 'var(--sidebar)',
      borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center',
      padding: '0 20px', gap: 16, flexShrink: 0,
    }}>
      {/* Page title */}
      <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 16, minWidth: 160 }}>
        {titles[page] || 'Dashboard'}
      </div>

      {/* Search */}
      <div style={{ flex: 1, maxWidth: 420, position: 'relative' }}>
        <div style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text3)', pointerEvents: 'none' }}>
          <Icons.Search size={15} />
        </div>
        <input
          value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search posts, accounts, content…"
          style={{
            width: '100%', background: 'rgba(255,255,255,0.04)',
            border: '1px solid var(--border)', borderRadius: 10,
            padding: '8px 12px 8px 34px', color: 'var(--text)',
            fontSize: 13, outline: 'none',
          }}
          onFocus={e => e.target.style.borderColor = 'var(--purple)'}
          onBlur={e => e.target.style.borderColor = 'var(--border)'}
        />
      </div>

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* Dark mode */}
        <button
          onClick={onToggleDark}
          style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'var(--text2)', transition: 'all 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'var(--text)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'var(--text2)'; }}
          title="Toggle theme"
        >
          {darkMode ? <Icons.Sun size={15} /> : <Icons.Moon size={15} />}
        </button>

        {/* Notifications */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            style={{
              width: 36, height: 36, borderRadius: 10,
              background: notifOpen ? 'var(--purple-dim)' : 'rgba(255,255,255,0.05)',
              border: `1px solid ${notifOpen ? 'rgba(124,58,237,0.4)' : 'var(--border)'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: notifOpen ? 'var(--purple-light)' : 'var(--text2)',
              position: 'relative', transition: 'all 0.15s',
            }}
          >
            <Icons.Bell size={15} />
            <span style={{
              position: 'absolute', top: 6, right: 6, width: 7, height: 7,
              borderRadius: '50%', background: 'var(--red)',
              border: '1.5px solid var(--sidebar)',
            }}/>
          </button>

          {notifOpen && (
            <div style={{
              position: 'absolute', top: 44, right: 0, width: 300,
              background: '#1a1a2e', border: '1px solid var(--border2)',
              borderRadius: 12, overflow: 'hidden',
              boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
              zIndex: 100,
            }}>
              <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, fontSize: 13 }}>Notifications</span>
                <Badge variant="purple">3 new</Badge>
              </div>
              {notifs.map(n => (
                <div key={n.id} style={{
                  padding: '11px 16px', borderBottom: '1px solid var(--border)',
                  display: 'flex', gap: 10, alignItems: 'flex-start',
                  cursor: 'pointer', transition: 'background 0.15s',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{
                    width: 8, height: 8, borderRadius: '50%', marginTop: 5, flexShrink: 0,
                    background: n.type === 'success' ? 'var(--green)' : n.type === 'warn' ? 'var(--amber)' : 'var(--blue)',
                  }}/>
                  <div>
                    <div style={{ fontSize: 12.5 }}>{n.text}</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 3 }}>{n.time}</div>
                  </div>
                </div>
              ))}
              <div style={{ padding: '10px 16px', textAlign: 'center' }}>
                <span style={{ fontSize: 12, color: 'var(--purple-light)', cursor: 'pointer' }}>View all notifications</span>
              </div>
            </div>
          )}
        </div>

        {/* Avatar */}
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--purple), var(--blue))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 700, color: '#fff', cursor: 'pointer',
          boxShadow: '0 0 10px rgba(124,58,237,0.3)',
        }}>A</div>
      </div>
    </div>
  );
};

Object.assign(window, { Header });
