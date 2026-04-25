const { useState, useEffect } = React;

const SCHEDULED_POSTS = [
  { id: 1, platform: 'linkedin', time: 'Today, 2:00 PM', text: 'Excited to share our Q1 results — 40% growth in user engagement across all channels…', status: 'scheduled' },
  { id: 2, platform: 'instagram', time: 'Today, 5:30 PM', text: '✨ Behind the scenes of our latest product launch. Swipe to see the team in action…', status: 'scheduled' },
  { id: 3, platform: 'facebook', time: 'Tomorrow, 9:00 AM', text: 'Join us for a live webinar on social media best practices this Thursday at 3PM EST…', status: 'scheduled' },
  { id: 4, platform: 'linkedin', time: 'Tomorrow, 11:00 AM', text: 'We\'re hiring! Looking for a Senior Product Designer to join our growing team…', status: 'draft' },
];

const AI_SUGGESTIONS = [
  {
    id: 1, topic: '🚀 Industry Trend',
    title: 'AI in Marketing 2025',
    preview: 'AI adoption in B2B marketing has hit 78% — here\'s what that means for your brand strategy and content pipeline…',
    tags: ['#AIMarketing', '#B2B', '#Growth'],
    platform: 'linkedin',
  },
  {
    id: 2, topic: '📊 Data Story',
    title: 'Q1 Engagement Report',
    preview: 'Our engagement rates jumped 3x this quarter. Here are the 5 content types that drove the most interaction…',
    tags: ['#Analytics', '#ContentStrategy'],
    platform: 'instagram',
  },
  {
    id: 3, topic: '💡 Tip Post',
    title: '7 Hooks That Stop the Scroll',
    preview: 'Tired of low reach? These 7 proven opening hooks will grab attention in the first 2 seconds of any post…',
    tags: ['#SocialMedia', '#Copywriting', '#Tips'],
    platform: 'facebook',
  },
];

const ACTIVITY = [
  { id: 1, user: 'Alex M.', action: 'published a post on', platform: 'LinkedIn', time: '12 min ago', avatar: 'A' },
  { id: 2, user: 'AI Agent', action: 'generated 3 posts for', platform: 'Instagram', time: '1h ago', avatar: '✦' },
  { id: 3, user: 'Alex M.', action: 'scheduled a post on', platform: 'Facebook', time: '2h ago', avatar: 'A' },
  { id: 4, user: 'Automation', action: 'ran daily digest for', platform: 'LinkedIn', time: '8h ago', avatar: '⚡' },
  { id: 5, user: 'Alex M.', action: 'connected account on', platform: 'Instagram', time: '1d ago', avatar: 'A' },
];

const Dashboard = ({ onNav, addToast }) => {
  const [loading, setLoading] = useState(true);
  const [used, setUsed] = useState({});

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  const handleUse = (id) => {
    setUsed(u => ({ ...u, [id]: true }));
    addToast('Post added to Content Generator!', 'success');
  };

  const platformColor = { facebook: 'var(--fb)', instagram: 'var(--ig)', linkedin: 'var(--li)' };
  const platformLabel = { facebook: 'Facebook', instagram: 'Instagram', linkedin: 'LinkedIn' };

  return (
    <div className="fade-in" style={{ padding: 24, overflowY: 'auto', height: '100%' }}>
      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 20 }}>
        {loading ? (
          Array(4).fill(0).map((_, i) => (
            <Card key={i} style={{ padding: 20 }}>
              <Skeleton width={40} height={40} style={{ borderRadius: 10, marginBottom: 16 }} />
              <Skeleton height={28} width="60%" style={{ marginBottom: 8 }} />
              <Skeleton height={14} width="80%" />
            </Card>
          ))
        ) : (
          <>
            <StatCard label="Posts Published This Month" value={124} change={18} icon={<Icons.Send size={18} />} color="purple" />
            <StatCard label="Scheduled Posts Pending" value={31} change={5} icon={<Icons.Clock size={18} />} color="blue" />
            <StatCard label="Avg Engagement Rate" value="4.7" suffix="%" change={12} icon={<Icons.TrendingUp size={18} />} color="green" />
            <StatCard label="Follower Growth" value="2.3" suffix="%" change={8} icon={<Icons.Users size={18} />} color="pink" />
          </>
        )}
      </div>

      {/* Two column */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 20 }}>
        {/* Scheduled posts */}
        <Card style={{ padding: 18 }}>
          <SectionHeader
            title="Upcoming Scheduled Posts"
            subtitle="Next 48 hours"
            action={<Btn size="xs" variant="secondary" onClick={() => onNav('calendar')}>View Calendar</Btn>}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {SCHEDULED_POSTS.map(post => (
              <div key={post.id} style={{
                display: 'flex', gap: 12, alignItems: 'flex-start',
                padding: '10px 12px', borderRadius: 10,
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--border)',
              }}>
                <div style={{
                  width: 8, height: 8, borderRadius: '50%', marginTop: 6, flexShrink: 0,
                  background: platformColor[post.platform],
                  boxShadow: `0 0 6px ${platformColor[post.platform]}`,
                }}/>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <PlatformPill platform={post.platform} />
                    <span style={{ fontSize: 11.5, color: 'var(--text3)' }}>{post.time}</span>
                    <Badge variant={post.status === 'scheduled' ? 'blue' : 'amber'} size="sm">
                      {post.status}
                    </Badge>
                  </div>
                  <p style={{ fontSize: 12.5, color: 'var(--text2)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {post.text}
                  </p>
                </div>
                <Btn size="xs" variant="ghost" icon={<Icons.Edit size={12} />} style={{ flexShrink: 0 }}></Btn>
              </div>
            ))}
          </div>
        </Card>

        {/* AI Suggestions */}
        <Card style={{ padding: 18 }}>
          <SectionHeader
            title="AI Content Suggestions"
            subtitle="Based on trending topics in your industry"
            action={
              <div style={{ display: 'flex', gap: 6 }}>
                <Icons.Sparkles size={14} color="var(--purple-light)" />
                <span style={{ fontSize: 12, color: 'var(--purple-light)', fontWeight: 600 }}>AI-powered</span>
              </div>
            }
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {AI_SUGGESTIONS.map(s => (
              <div key={s.id} style={{
                padding: '12px 14px', borderRadius: 10,
                background: 'rgba(124,58,237,0.06)',
                border: '1px solid rgba(124,58,237,0.18)',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                  <div>
                    <span style={{ fontSize: 11, color: 'var(--purple-light)', fontWeight: 600 }}>{s.topic}</span>
                    <div style={{ fontSize: 13, fontWeight: 700, fontFamily: "'Plus Jakarta Sans',sans-serif", marginTop: 2 }}>{s.title}</div>
                  </div>
                  <PlatformPill platform={s.platform} />
                </div>
                <p style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 8, lineHeight: 1.55 }}>{s.preview}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {s.tags.map(t => (
                      <span key={t} style={{ fontSize: 10.5, color: 'var(--blue)', background: 'var(--blue-dim)', padding: '2px 6px', borderRadius: 4 }}>{t}</span>
                    ))}
                  </div>
                  <Btn
                    size="xs"
                    variant={used[s.id] ? 'green' : 'primary'}
                    onClick={() => handleUse(s.id)}
                    icon={used[s.id] ? <Icons.Check size={11} /> : <Icons.Wand size={11} />}
                  >
                    {used[s.id] ? 'Added' : 'Use This'}
                  </Btn>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Activity feed */}
      <Card style={{ padding: 18 }}>
        <SectionHeader title="Recent Activity" subtitle="What's been happening across your accounts" />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {ACTIVITY.map((a, i) => (
            <div key={a.id} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 0',
              borderBottom: i < ACTIVITY.length - 1 ? '1px solid var(--border)' : 'none',
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                background: a.avatar === '✦' ? 'linear-gradient(135deg, var(--purple), var(--blue))' : a.avatar === '⚡' ? 'var(--green-dim)' : 'rgba(255,255,255,0.08)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: a.avatar === '✦' || a.avatar === '⚡' ? 13 : 12,
                color: a.avatar === '⚡' ? 'var(--green)' : '#fff',
                fontWeight: 700, flexShrink: 0,
              }}>{a.avatar}</div>
              <div style={{ flex: 1, fontSize: 13 }}>
                <span style={{ fontWeight: 600 }}>{a.user}</span>
                <span style={{ color: 'var(--text2)' }}> {a.action} </span>
                <span style={{ fontWeight: 600, color: a.platform === 'LinkedIn' ? 'var(--li)' : a.platform === 'Instagram' ? 'var(--ig)' : 'var(--fb)' }}>{a.platform}</span>
              </div>
              <span style={{ fontSize: 11.5, color: 'var(--text3)', flexShrink: 0 }}>{a.time}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

Object.assign(window, { Dashboard });
