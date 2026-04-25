const { useState } = React;

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'Dashboard' },
  { id: 'generator', label: 'Content Generator', icon: 'Wand' },
  { id: 'calendar', label: 'Content Calendar', icon: 'Calendar' },
  { id: 'scheduled', label: 'Scheduled Posts', icon: 'Clock' },
  { id: 'analytics', label: 'Analytics', icon: 'BarChart' },
  { id: 'accounts', label: 'Social Accounts', icon: 'Users' },
  { id: 'profile', label: 'Company Profile', icon: 'Building' },
  { id: 'automation', label: 'Automation Rules', icon: 'Zap' },
  { id: 'settings', label: 'Settings', icon: 'Settings' },
];

const Sidebar = ({ active, onNav, collapsed, onToggle }) => {
  return (
    <div style={{
      width: collapsed ? 64 : 220,
      background: 'var(--sidebar)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      transition: 'width 0.22s ease',
      flexShrink: 0,
      overflow: 'hidden',
      position: 'relative',
      zIndex: 10,
    }}>
      {/* Logo */}
      <div style={{
        padding: collapsed ? '20px 0' : '20px 18px',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'space-between',
        gap: 10,
        minHeight: 64,
      }}>
        {!collapsed && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, overflow: 'hidden' }}>
            <div style={{
              width: 30, height: 30, borderRadius: 8,
              background: 'linear-gradient(135deg, var(--purple), #3b82f6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 0 14px rgba(124,58,237,0.5)',
            }}>
              <Icons.Sparkles size={15} color="#fff" />
            </div>
            <span style={{
              fontSize: 13, fontWeight: 800,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              whiteSpace: 'nowrap',
              background: 'linear-gradient(135deg, #c4b5fd, #93c5fd)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>SocialAI</span>
          </div>
        )}
        {collapsed && (
          <div style={{
            width: 30, height: 30, borderRadius: 8,
            background: 'linear-gradient(135deg, var(--purple), #3b82f6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 14px rgba(124,58,237,0.4)',
          }}>
            <Icons.Sparkles size={15} color="#fff" />
          </div>
        )}
        <button
          onClick={onToggle}
          style={{
            background: 'none', border: 'none', color: 'var(--text3)',
            cursor: 'pointer', padding: 4, borderRadius: 6,
            display: 'flex', alignItems: 'center',
            transition: 'color 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text3)'}
        >
          <Icons.Menu size={16} />
        </button>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '10px 8px', overflowY: 'auto', overflowX: 'hidden' }}>
        {NAV_ITEMS.map(item => {
          const isActive = active === item.id;
          const Icon = Icons[item.icon];
          return (
            <div
              key={item.id}
              onClick={() => onNav(item.id)}
              title={collapsed ? item.label : ''}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: collapsed ? '10px 0' : '9px 12px',
                justifyContent: collapsed ? 'center' : 'flex-start',
                borderRadius: 10,
                marginBottom: 2,
                cursor: 'pointer',
                background: isActive ? 'var(--purple-dim)' : 'transparent',
                color: isActive ? 'var(--purple-light)' : 'var(--text2)',
                transition: 'all 0.15s',
                position: 'relative',
                whiteSpace: 'nowrap',
                boxShadow: isActive ? '0 0 12px rgba(124,58,237,0.15)' : 'none',
              }}
              onMouseEnter={e => {
                if (!isActive) {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                  e.currentTarget.style.color = 'var(--text)';
                }
              }}
              onMouseLeave={e => {
                if (!isActive) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--text2)';
                }
              }}
            >
              {isActive && (
                <div style={{
                  position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)',
                  width: 3, height: 18, borderRadius: '0 3px 3px 0',
                  background: 'var(--purple-light)',
                }}/>
              )}
              <Icon size={17} color="currentColor" />
              {!collapsed && (
                <span style={{ fontSize: 13, fontWeight: isActive ? 600 : 400 }}>{item.label}</span>
              )}
            </div>
          );
        })}
      </nav>

      {/* User */}
      {!collapsed && (
        <div style={{
          padding: '12px 12px',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--purple), var(--blue))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 700, color: '#fff', flexShrink: 0,
          }}>A</div>
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Alex Morgan</div>
            <div style={{ fontSize: 11, color: 'var(--text3)' }}>Pro Plan</div>
          </div>
        </div>
      )}
      {collapsed && (
        <div style={{ padding: '12px 0', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'center' }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--purple), var(--blue))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 700, color: '#fff',
          }}>A</div>
        </div>
      )}
    </div>
  );
};

Object.assign(window, { Sidebar });
