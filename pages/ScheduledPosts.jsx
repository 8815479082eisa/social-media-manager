const { useState } = React;

const ALL_POSTS = [
  { id: 1, platform: 'linkedin', time: 'Apr 26, 2026 · 2:00 PM', text: 'Excited to share our Q1 results — 40% growth in user engagement across all channels this quarter. Here\'s what we did differently…', status: 'scheduled', author: 'AI Generated' },
  { id: 2, platform: 'instagram', time: 'Apr 26, 2026 · 5:30 PM', text: '✨ Behind the scenes of our latest product launch. Swipe to see the team in action and what went into making this happen…', status: 'scheduled', author: 'Alex Morgan' },
  { id: 3, platform: 'facebook', time: 'Apr 27, 2026 · 9:00 AM', text: 'Join us for a live webinar on social media best practices this Thursday at 3PM EST. Register for free at the link in bio!', status: 'scheduled', author: 'Automation' },
  { id: 4, platform: 'linkedin', time: 'Apr 27, 2026 · 11:00 AM', text: 'We\'re hiring! Looking for a Senior Product Designer to join our growing team in New York or remote. Apply via our website.', status: 'draft', author: 'Alex Morgan' },
  { id: 5, platform: 'instagram', time: 'Apr 28, 2026 · 6:00 PM', text: 'AI adoption in B2B marketing has hit 78% — here\'s what that means for your brand strategy and content pipeline going into Q2…', status: 'scheduled', author: 'AI Generated' },
  { id: 6, platform: 'facebook', time: 'Apr 24, 2026 · 12:00 PM', text: 'Thank you to everyone who attended our webinar! The recording is now available on our website. Over 500 attendees — wow!', status: 'published', author: 'Alex Morgan' },
  { id: 7, platform: 'linkedin', time: 'Apr 23, 2026 · 9:30 AM', text: '7 content hooks that stop the scroll every single time. Save this post and use it on your next piece of content 📌', status: 'published', author: 'AI Generated' },
  { id: 8, platform: 'instagram', time: 'Apr 22, 2026 · 4:00 PM', text: 'Monday motivation: your brand story matters more than your product features. Here\'s how to lead with authenticity…', status: 'failed', author: 'Automation' },
];

const platformColor = { facebook: '#1877F2', instagram: '#E1306C', linkedin: '#0077B5' };
const statusVariant = { scheduled: 'blue', published: 'green', draft: 'amber', failed: 'red' };

const ScheduledPosts = ({ addToast }) => {
  const [posts, setPosts] = useState(ALL_POSTS);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [sortBy, setSortBy] = useState('time');

  const filtered = posts.filter(p => {
    const matchStatus = filter === 'all' || p.status === filter;
    const matchSearch = !search || p.text.toLowerCase().includes(search.toLowerCase()) || p.platform.includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const deletePost = (id) => {
    setPosts(p => p.filter(x => x.id !== id));
    if (selected?.id === id) setSelected(null);
    addToast('Post deleted.', 'info');
  };

  const publishNow = (id) => {
    setPosts(p => p.map(x => x.id === id ? { ...x, status: 'published' } : x));
    addToast('Post published successfully!', 'success');
  };

  return (
    <div className="fade-in" style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
      {/* List */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 24, overflowY: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18, flexWrap: 'wrap' }}>
          <h2 style={{ fontSize: 18, fontWeight: 800, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Scheduled Posts</h2>
          <Badge variant="purple">{posts.filter(p => p.status === 'scheduled').length} pending</Badge>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
            <Input placeholder="Search posts…" value={search} onChange={e => setSearch(e.target.value)} prefix={<Icons.Search size={13} />} style={{ width: 220 }} />
            <Select value={filter} onChange={setFilter} options={[
              { value: 'all', label: 'All Posts' },
              { value: 'scheduled', label: 'Scheduled' },
              { value: 'published', label: 'Published' },
              { value: 'draft', label: 'Drafts' },
              { value: 'failed', label: 'Failed' },
            ]} />
            <Btn variant="primary" size="sm" icon={<Icons.Plus size={14} />}>New Post</Btn>
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 16 }}>
          {[
            { label: 'Scheduled', count: posts.filter(p => p.status === 'scheduled').length, color: 'var(--blue)', bg: 'var(--blue-dim)' },
            { label: 'Published', count: posts.filter(p => p.status === 'published').length, color: 'var(--green)', bg: 'var(--green-dim)' },
            { label: 'Drafts', count: posts.filter(p => p.status === 'draft').length, color: 'var(--amber)', bg: 'rgba(245,158,11,0.15)' },
            { label: 'Failed', count: posts.filter(p => p.status === 'failed').length, color: 'var(--red)', bg: 'var(--red-dim)' },
          ].map(s => (
            <div key={s.label} onClick={() => setFilter(s.label.toLowerCase())} style={{
              padding: '10px 14px', borderRadius: 10, background: 'var(--card)',
              border: `1px solid ${filter === s.label.toLowerCase() ? s.color : 'var(--border)'}`,
              cursor: 'pointer', transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 14, fontWeight: 800, color: s.color }}>{s.count}</span>
              </div>
              <span style={{ fontSize: 12.5, color: 'var(--text2)' }}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Posts list */}
        <Card style={{ flex: 1 }}>
          {filtered.length === 0 ? (
            <div style={{ padding: 48, textAlign: 'center', color: 'var(--text3)' }}>
              <Icons.Calendar size={40} color="var(--text3)" />
              <div style={{ marginTop: 12, fontSize: 14 }}>No posts found</div>
            </div>
          ) : (
            filtered.map((post, i) => (
              <div
                key={post.id}
                onClick={() => setSelected(post)}
                className="hover-row"
                style={{
                  display: 'flex', alignItems: 'flex-start', gap: 14, padding: '14px 18px',
                  borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none',
                  cursor: 'pointer',
                  background: selected?.id === post.id ? 'rgba(124,58,237,0.07)' : 'transparent',
                  transition: 'background 0.15s',
                }}
              >
                {/* Platform dot */}
                <div style={{
                  width: 10, height: 10, borderRadius: '50%', marginTop: 5, flexShrink: 0,
                  background: platformColor[post.platform],
                  boxShadow: `0 0 6px ${platformColor[post.platform]}88`,
                }}/>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                    <PlatformPill platform={post.platform} />
                    <span style={{ fontSize: 12, color: 'var(--text3)' }}>{post.time}</span>
                    <Badge variant={statusVariant[post.status]}>{post.status}</Badge>
                    <span style={{ fontSize: 11, color: 'var(--text3)', marginLeft: 'auto' }}>by {post.author}</span>
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.55, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {post.text}
                  </p>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: 4, flexShrink: 0 }} onClick={e => e.stopPropagation()}>
                  {post.status !== 'published' && (
                    <button
                      title="Publish Now"
                      onClick={() => publishNow(post.id)}
                      style={{ width: 28, height: 28, borderRadius: 7, background: 'var(--green-dim)', border: 'none', cursor: 'pointer', color: 'var(--green)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(16,185,129,0.3)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'var(--green-dim)'}
                    ><Icons.Send size={13} /></button>
                  )}
                  <button
                    title="Edit"
                    style={{ width: 28, height: 28, borderRadius: 7, background: 'rgba(255,255,255,0.05)', border: 'none', cursor: 'pointer', color: 'var(--text3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'var(--text)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'var(--text3)'; }}
                  ><Icons.Edit size={13} /></button>
                  <button
                    title="Delete"
                    onClick={() => deletePost(post.id)}
                    style={{ width: 28, height: 28, borderRadius: 7, background: 'rgba(255,255,255,0.05)', border: 'none', cursor: 'pointer', color: 'var(--text3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'var(--red-dim)'; e.currentTarget.style.color = 'var(--red)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'var(--text3)'; }}
                  ><Icons.Trash size={13} /></button>
                </div>
              </div>
            ))
          )}
        </Card>
      </div>

      {/* Detail panel */}
      {selected && (
        <div style={{
          width: 300, background: 'var(--sidebar)', borderLeft: '1px solid var(--border)',
          padding: 20, overflowY: 'auto', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 14,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 14 }}>Post Preview</span>
            <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer' }}><Icons.X size={16} /></button>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <PlatformPill platform={selected.platform} />
            <Badge variant={statusVariant[selected.status]}>{selected.status}</Badge>
          </div>

          {/* Mock preview */}
          <div style={{ borderRadius: 10, overflow: 'hidden', border: `1px solid ${platformColor[selected.platform]}33` }}>
            <div style={{ background: `${platformColor[selected.platform]}18`, padding: '8px 12px', fontSize: 11, fontWeight: 700, color: platformColor[selected.platform] }}>
              {selected.platform.toUpperCase()} PREVIEW
            </div>
            <div style={{ padding: 12, background: 'rgba(0,0,0,0.2)' }}>
              <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, var(--purple), var(--blue))' }}/>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>Acme Corp</div>
                  <div style={{ fontSize: 10, color: 'var(--text3)' }}>{selected.time}</div>
                </div>
              </div>
              <p style={{ fontSize: 12.5, lineHeight: 1.6, color: 'var(--text2)' }}>{selected.text}</p>
              {/* Engagement mock */}
              {selected.status === 'published' && (
                <div style={{ display: 'flex', gap: 12, marginTop: 10, paddingTop: 8, borderTop: '1px solid var(--border)' }}>
                  <span style={{ fontSize: 11, color: 'var(--text3)', display: 'flex', alignItems: 'center', gap: 3 }}><Icons.Heart size={11}/> 421</span>
                  <span style={{ fontSize: 11, color: 'var(--text3)', display: 'flex', alignItems: 'center', gap: 3 }}><Icons.MessageSquare size={11}/> 38</span>
                  <span style={{ fontSize: 11, color: 'var(--text3)', display: 'flex', alignItems: 'center', gap: 3 }}><Icons.Share2 size={11}/> 92</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 5, fontWeight: 600 }}>EDIT CONTENT</div>
            <textarea defaultValue={selected.text} style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', borderRadius: 8, padding: 10, color: 'var(--text)', fontSize: 12.5, lineHeight: 1.6, outline: 'none', minHeight: 90 }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 'auto' }}>
            {selected.status !== 'published' && (
              <Btn variant="primary" size="sm" style={{ width: '100%', justifyContent: 'center' }} icon={<Icons.Send size={13} />}
                onClick={() => { publishNow(selected.id); setSelected(null); }}>Publish Now</Btn>
            )}
            <Btn variant="secondary" size="sm" style={{ width: '100%', justifyContent: 'center' }}>Save Changes</Btn>
            <Btn variant="danger" size="sm" style={{ width: '100%', justifyContent: 'center' }} icon={<Icons.Trash size={13} />}
              onClick={() => deletePost(selected.id)}>Delete Post</Btn>
          </div>
        </div>
      )}
    </div>
  );
};

Object.assign(window, { ScheduledPosts });
