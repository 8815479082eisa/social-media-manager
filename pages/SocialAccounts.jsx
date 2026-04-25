const { useState } = React;

const ACCOUNTS = [
  {
    id: 'facebook',
    name: 'Facebook',
    Icon: FBIcon,
    bannerColor: '#1877F2',
    connected: true,
    accountName: 'Acme Corp Official Page',
    followers: 24800,
    lastPost: 'Apr 24, 2026',
    permissions: ['Read posts', 'Publish posts', 'Read insights', 'Manage pages'],
  },
  {
    id: 'instagram',
    name: 'Instagram',
    Icon: IGIcon,
    bannerColor: '#E1306C',
    connected: true,
    accountName: '@acmecorp',
    followers: 18340,
    lastPost: 'Apr 25, 2026',
    permissions: ['Read media', 'Publish content', 'Read insights', 'Manage comments'],
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    Icon: LIIcon,
    bannerColor: '#0077B5',
    connected: false,
    accountName: '—',
    followers: 0,
    lastPost: '—',
    permissions: ['Share posts', 'Read analytics', 'Manage company page'],
  },
];

const SocialAccounts = ({ addToast }) => {
  const [accounts, setAccounts] = useState(ACCOUNTS);
  const [refreshing, setRefreshing] = useState({});

  const toggle = (id) => {
    setAccounts(prev => prev.map(a => {
      if (a.id !== id) return a;
      const next = !a.connected;
      addToast(next ? `${a.name} connected!` : `${a.name} disconnected`, next ? 'success' : 'info');
      return { ...a, connected: next };
    }));
  };

  const refresh = (id) => {
    setRefreshing(r => ({ ...r, [id]: true }));
    setTimeout(() => {
      setRefreshing(r => ({ ...r, [id]: false }));
      addToast('Token refreshed successfully!', 'success');
    }, 1600);
  };

  return (
    <div className="fade-in" style={{ padding: 24, overflowY: 'auto', height: '100%' }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, fontFamily: "'Plus Jakarta Sans',sans-serif", marginBottom: 4 }}>Connected Accounts</h2>
        <p style={{ color: 'var(--text2)', fontSize: 14 }}>Manage your social media platform connections and permissions.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 28 }}>
        {accounts.map(acc => (
          <Card key={acc.id} glow={acc.connected} style={{ overflow: 'hidden' }}>
            {/* Banner */}
            <div style={{
              height: 70, background: acc.connected
                ? `linear-gradient(135deg, ${acc.bannerColor}22, ${acc.bannerColor}44)`
                : 'rgba(255,255,255,0.03)',
              borderBottom: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '0 18px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <acc.Icon size={28} />
                <span style={{ fontSize: 16, fontWeight: 800, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>{acc.name}</span>
              </div>
              <Badge variant={acc.connected ? 'green' : 'red'}>
                {acc.connected ? '● Connected' : '○ Disconnected'}
              </Badge>
            </div>

            {/* Body */}
            <div style={{ padding: 18 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 3 }}>ACCOUNT</div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{acc.accountName}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 3 }}>FOLLOWERS</div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{acc.connected ? acc.followers.toLocaleString() : '—'}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 3 }}>LAST POST</div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{acc.lastPost}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 3 }}>STATUS</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: acc.connected ? 'var(--green)' : 'var(--text3)' }}>
                    {acc.connected ? 'Active' : 'Not linked'}
                  </div>
                </div>
              </div>

              {/* Permissions */}
              <div style={{
                padding: '10px 12px', borderRadius: 8,
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--border)',
                marginBottom: 14,
              }}>
                <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 7, fontWeight: 600, letterSpacing: '0.05em' }}>PLATFORM PERMISSIONS</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  {acc.permissions.map(p => (
                    <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
                      <div style={{
                        width: 14, height: 14, borderRadius: '50%',
                        background: acc.connected ? 'var(--green-dim)' : 'rgba(255,255,255,0.05)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        {acc.connected && <Icons.Check size={9} color="var(--green)" />}
                      </div>
                      <span style={{ color: acc.connected ? 'var(--text)' : 'var(--text3)' }}>{p}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <Btn
                  size="sm"
                  variant={acc.connected ? 'danger' : 'primary'}
                  onClick={() => toggle(acc.id)}
                  style={{ flex: 1 }}
                >
                  {acc.connected ? 'Disconnect' : 'Connect Account'}
                </Btn>
                {acc.connected && (
                  <Btn
                    size="sm"
                    variant="secondary"
                    onClick={() => refresh(acc.id)}
                    icon={<Icons.RefreshCw size={13} style={{ animation: refreshing[acc.id] ? 'spin 1s linear infinite' : 'none' }} />}
                  >
                    {refreshing[acc.id] ? 'Refreshing…' : 'Refresh Token'}
                  </Btn>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Stats summary */}
      <Card style={{ padding: 18 }}>
        <SectionHeader title="Account Summary" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {[
            { label: 'Total Connected', value: accounts.filter(a => a.connected).length + '/3', color: 'var(--green)' },
            { label: 'Total Followers', value: accounts.filter(a => a.connected).reduce((s, a) => s + a.followers, 0).toLocaleString(), color: 'var(--purple-light)' },
            { label: 'Platforms Active', value: accounts.filter(a => a.connected).map(a => a.name).join(', ') || 'None', color: 'var(--blue)', small: true },
            { label: 'Last Sync', value: 'Just now', color: 'var(--text2)' },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center', padding: '12px 8px' }}>
              <div style={{ fontSize: s.small ? 14 : 24, fontWeight: 700, fontFamily: "'Plus Jakarta Sans',sans-serif", color: s.color, marginBottom: 4 }}>{s.value}</div>
              <div style={{ fontSize: 12, color: 'var(--text3)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

Object.assign(window, { SocialAccounts });
