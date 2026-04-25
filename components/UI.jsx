// Shared UI components
const { useState, useEffect, useRef } = React;

// Badge
const Badge = ({ children, variant = 'default', size = 'sm' }) => {
  const variants = {
    default: { bg: 'rgba(255,255,255,0.08)', color: 'var(--text2)' },
    purple: { bg: 'var(--purple-dim)', color: 'var(--purple-light)' },
    green: { bg: 'var(--green-dim)', color: 'var(--green)' },
    red: { bg: 'var(--red-dim)', color: 'var(--red)' },
    blue: { bg: 'var(--blue-dim)', color: 'var(--blue)' },
    amber: { bg: 'rgba(245,158,11,0.15)', color: 'var(--amber)' },
    pink: { bg: 'rgba(236,72,153,0.15)', color: 'var(--pink)' },
  };
  const v = variants[variant] || variants.default;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: size === 'sm' ? '2px 8px' : '4px 10px',
      borderRadius: 20, fontSize: size === 'sm' ? 11 : 12,
      fontWeight: 600, letterSpacing: '0.02em',
      background: v.bg, color: v.color,
    }}>{children}</span>
  );
};

// Button
const Btn = ({ children, variant = 'primary', size = 'md', onClick, disabled, style = {}, icon }) => {
  const [hov, setHov] = useState(false);
  const variants = {
    primary: {
      background: hov ? 'var(--purple-light)' : 'var(--purple)',
      color: '#fff', border: 'none',
      boxShadow: hov ? '0 0 20px rgba(124,58,237,0.5)' : '0 0 12px rgba(124,58,237,0.25)',
    },
    secondary: {
      background: hov ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.06)',
      color: 'var(--text)', border: '1px solid var(--border2)',
    },
    ghost: {
      background: hov ? 'rgba(255,255,255,0.07)' : 'transparent',
      color: 'var(--text2)', border: 'none',
    },
    danger: {
      background: hov ? '#dc2626' : 'var(--red-dim)',
      color: hov ? '#fff' : 'var(--red)', border: 'none',
    },
    blue: {
      background: hov ? '#2563eb' : 'var(--blue-dim)',
      color: hov ? '#fff' : 'var(--blue)', border: 'none',
      boxShadow: hov ? '0 0 16px rgba(59,130,246,0.4)' : 'none',
    },
    green: {
      background: hov ? '#059669' : 'var(--green-dim)',
      color: hov ? '#fff' : 'var(--green)', border: 'none',
    },
  };
  const sizes = {
    xs: { padding: '4px 10px', fontSize: 12, gap: 4 },
    sm: { padding: '6px 14px', fontSize: 13, gap: 5 },
    md: { padding: '9px 18px', fontSize: 14, gap: 6 },
    lg: { padding: '12px 24px', fontSize: 15, gap: 8 },
  };
  const v = variants[variant] || variants.primary;
  const s = sizes[size] || sizes.md;
  return (
    <button
      onClick={onClick} disabled={disabled}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        gap: s.gap, padding: s.padding, fontSize: s.fontSize,
        fontWeight: 600, borderRadius: 10, cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'all 0.18s ease',
        fontFamily: "'DM Sans', sans-serif",
        ...v, ...style,
      }}
    >
      {icon && icon}{children}
    </button>
  );
};

// Card
const Card = ({ children, style = {}, onClick, glow }) => {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: 'var(--card)', borderRadius: 12,
        border: `1px solid ${hov && onClick ? 'rgba(124,58,237,0.4)' : 'var(--border)'}`,
        transition: 'all 0.18s ease',
        boxShadow: glow ? '0 0 30px rgba(124,58,237,0.12)' : hov && onClick ? '0 4px 24px rgba(0,0,0,0.3)' : 'none',
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
    >{children}</div>
  );
};

// Input
const Input = ({ placeholder, value, onChange, type = 'text', style = {}, prefix, suffix }) => (
  <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
    {prefix && <span style={{ position: 'absolute', left: 10, color: 'var(--text3)', pointerEvents: 'none' }}>{prefix}</span>}
    <input
      type={type} placeholder={placeholder} value={value} onChange={onChange}
      style={{
        width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
        borderRadius: 10, padding: prefix ? '9px 12px 9px 36px' : '9px 12px',
        color: 'var(--text)', fontSize: 14, outline: 'none',
        transition: 'border 0.15s',
        ...style,
      }}
      onFocus={e => e.target.style.borderColor = 'var(--purple)'}
      onBlur={e => e.target.style.borderColor = 'var(--border)'}
    />
    {suffix && <span style={{ position: 'absolute', right: 10, color: 'var(--text3)' }}>{suffix}</span>}
  </div>
);

// Select
const Select = ({ value, onChange, options, style = {} }) => (
  <select
    value={value} onChange={e => onChange(e.target.value)}
    style={{
      background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
      borderRadius: 10, padding: '9px 32px 9px 12px', color: 'var(--text)',
      fontSize: 14, outline: 'none', cursor: 'pointer',
      appearance: 'none', fontFamily: "'DM Sans', sans-serif",
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239898b8' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
      backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center',
      ...style,
    }}
  >
    {options.map(o => <option key={o.value || o} value={o.value || o}>{o.label || o}</option>)}
  </select>
);

// Toggle
const Toggle = ({ checked, onChange, label }) => (
  <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
    <div
      onClick={() => onChange(!checked)}
      style={{
        width: 40, height: 22, borderRadius: 11,
        background: checked ? 'var(--purple)' : 'rgba(255,255,255,0.1)',
        position: 'relative', transition: 'background 0.2s', flexShrink: 0,
        boxShadow: checked ? '0 0 10px rgba(124,58,237,0.4)' : 'none',
      }}
    >
      <div style={{
        position: 'absolute', top: 3, left: checked ? 21 : 3,
        width: 16, height: 16, borderRadius: '50%', background: '#fff',
        transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
      }}/>
    </div>
    {label && <span style={{ fontSize: 14, color: 'var(--text)' }}>{label}</span>}
  </label>
);

// Stat Card
const StatCard = ({ label, value, change, icon, color, prefix = '', suffix = '' }) => {
  const colors = {
    purple: { bg: 'var(--purple-dim)', color: 'var(--purple-light)' },
    blue: { bg: 'var(--blue-dim)', color: 'var(--blue)' },
    green: { bg: 'var(--green-dim)', color: 'var(--green)' },
    pink: { bg: 'rgba(236,72,153,0.15)', color: 'var(--pink)' },
  };
  const c = colors[color] || colors.purple;
  const isPos = change >= 0;
  return (
    <Card style={{ padding: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div style={{ width: 40, height: 40, borderRadius: 10, background: c.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.color }}>
          {icon}
        </div>
        {change !== undefined && (
          <Badge variant={isPos ? 'green' : 'red'}>
            {isPos ? '↑' : '↓'} {Math.abs(change)}%
          </Badge>
        )}
      </div>
      <div style={{ fontSize: 26, fontWeight: 700, fontFamily: "'Plus Jakarta Sans', sans-serif", marginBottom: 4 }}>
        {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
      </div>
      <div style={{ fontSize: 13, color: 'var(--text2)' }}>{label}</div>
    </Card>
  );
};

// Toast notification system
const ToastContainer = ({ toasts }) => (
  <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 9999, display: 'flex', flexDirection: 'column', gap: 8 }}>
    {toasts.map(t => (
      <div key={t.id} style={{
        background: t.type === 'error' ? '#1a0a0a' : t.type === 'success' ? '#0a1a12' : '#0d0d1a',
        border: `1px solid ${t.type === 'error' ? 'var(--red)' : t.type === 'success' ? 'var(--green)' : 'var(--purple)'}`,
        borderRadius: 10, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10,
        color: 'var(--text)', fontSize: 13, minWidth: 260,
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        animation: 'slideIn 0.2s ease',
      }}>
        <span style={{ color: t.type === 'error' ? 'var(--red)' : t.type === 'success' ? 'var(--green)' : 'var(--purple)' }}>
          {t.type === 'success' ? '✓' : t.type === 'error' ? '✕' : 'ℹ'}
        </span>
        {t.message}
      </div>
    ))}
  </div>
);

// Section header
const SectionHeader = ({ title, subtitle, action }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
    <div>
      <h3 style={{ fontSize: 15, fontWeight: 700, fontFamily: "'Plus Jakarta Sans', sans-serif", marginBottom: 2 }}>{title}</h3>
      {subtitle && <p style={{ fontSize: 12, color: 'var(--text2)' }}>{subtitle}</p>}
    </div>
    {action}
  </div>
);

// Platform pill
const PlatformPill = ({ platform }) => {
  const map = {
    facebook: { label: 'FB', color: 'var(--fb)', bg: 'rgba(24,119,242,0.15)' },
    instagram: { label: 'IG', color: 'var(--ig)', bg: 'rgba(225,48,108,0.15)' },
    linkedin: { label: 'LI', color: 'var(--li)', bg: 'rgba(0,119,181,0.15)' },
  };
  const p = map[platform] || map.facebook;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', padding: '2px 8px',
      borderRadius: 6, fontSize: 11, fontWeight: 700,
      background: p.bg, color: p.color,
    }}>{p.label}</span>
  );
};

// Skeleton loader
const Skeleton = ({ width = '100%', height = 16, style = {} }) => (
  <div style={{
    width, height, borderRadius: 6,
    background: 'linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite',
    ...style,
  }}/>
);

// Add global styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn { from { transform: translateX(20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
  @keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.3; } }
  .fade-in { animation: fadeIn 0.25s ease; }
  .hover-row:hover { background: rgba(255,255,255,0.03) !important; }
  input::placeholder, textarea::placeholder { color: var(--text3); }
  option { background: #1e1e38; }
  textarea { resize: vertical; }
`;
document.head.appendChild(style);

Object.assign(window, { Badge, Btn, Card, Input, Select, Toggle, StatCard, ToastContainer, SectionHeader, PlatformPill, Skeleton });
