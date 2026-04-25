const { useState } = React;

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const POSTS = {
  '2026-04-07': [{ id: 1, platform: 'linkedin', text: 'Q1 results are in — 40% growth in engagement...', status: 'published' }],
  '2026-04-09': [{ id: 2, platform: 'instagram', text: '✨ Behind the scenes of our product launch...', status: 'published' }, { id: 3, platform: 'facebook', text: 'Join us for a live webinar this Thursday!', status: 'published' }],
  '2026-04-14': [{ id: 4, platform: 'linkedin', text: 'We\'re hiring! Senior Product Designer role open...', status: 'published' }],
  '2026-04-16': [{ id: 5, platform: 'instagram', text: 'AI adoption in B2B marketing hit 78% this year...', status: 'published' }],
  '2026-04-21': [{ id: 6, platform: 'facebook', text: 'Monday motivation: your brand story matters more...', status: 'published' }],
  '2026-04-23': [{ id: 7, platform: 'linkedin', text: '7 content hooks that stop the scroll every time...', status: 'published' }, { id: 8, platform: 'instagram', text: 'Swipe to see our team at the marketing summit!', status: 'published' }],
  '2026-04-26': [{ id: 9, platform: 'linkedin', text: 'Excited to share our Q1 results — 40% growth...', status: 'scheduled' }],
  '2026-04-27': [{ id: 10, platform: 'instagram', text: '✨ Behind the scenes of our latest product launch...', status: 'scheduled' }],
  '2026-04-28': [{ id: 11, platform: 'facebook', text: 'Join us for a live webinar on social media...', status: 'scheduled' }, { id: 12, platform: 'linkedin', text: 'We\'re hiring! Looking for a Senior Product Designer...', status: 'draft' }],
  '2026-04-30': [{ id: 13, platform: 'instagram', text: 'Month-end wrap: here\'s what performed best...', status: 'scheduled' }],
};

const platformColor = { facebook: '#1877F2', instagram: '#E1306C', linkedin: '#0077B5' };
const statusVariant = { scheduled: 'blue', published: 'green', draft: 'amber', failed: 'red' };

const CalendarPage = ({ addToast }) => {
  const [view, setView] = useState('month');
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(3); // April
  const [selected, setSelected] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [filter, setFilter] = useState('all');

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = Array(firstDay).fill(null).concat(Array.from({ length: daysInMonth }, (_, i) => i + 1));
  while (cells.length % 7 !== 0) cells.push(null);

  const today = `2026-04-26`;

  const getDateKey = (day) => `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  const prevMonth = () => { if (month === 0) { setMonth(11); setYear(y => y - 1); } else setMonth(m => m - 1); };
  const nextMonth = () => { if (month === 11) { setMonth(0); setYear(y => y + 1); } else setMonth(m => m + 1); };

  const filteredPosts = (day) => {
    const key = getDateKey(day);
    return (POSTS[key] || []).filter(p => filter === 'all' || p.status === filter);
  };

  return (
    <div className="fade-in" style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
      {/* Main calendar */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 24, overflowY: 'auto' }}>
        {/* Top bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{ display: 'flex', gap: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 10, padding: 3 }}>
            {['month', 'week', 'day'].map(v => (
              <button key={v} onClick={() => setView(v)} style={{
                padding: '5px 14px', borderRadius: 8, fontSize: 12.5, fontWeight: 600,
                background: view === v ? 'var(--purple)' : 'transparent',
                color: view === v ? '#fff' : 'var(--text2)',
                border: 'none', cursor: 'pointer', transition: 'all 0.15s', fontFamily: "'DM Sans',sans-serif",
              }}>{v.charAt(0).toUpperCase() + v.slice(1)}</button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 8 }}>
            <button onClick={prevMonth} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: 8, width: 30, height: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text2)' }}>
              <Icons.ChevronLeft size={14} />
            </button>
            <span style={{ fontSize: 15, fontWeight: 700, fontFamily: "'Plus Jakarta Sans',sans-serif", minWidth: 140, textAlign: 'center' }}>
              {MONTHS[month]} {year}
            </span>
            <button onClick={nextMonth} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: 8, width: 30, height: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text2)' }}>
              <Icons.ChevronRight size={14} />
            </button>
          </div>

          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
            {/* Status filter */}
            <Select value={filter} onChange={setFilter} options={[
              { value: 'all', label: 'All Posts' },
              { value: 'scheduled', label: 'Scheduled' },
              { value: 'published', label: 'Published' },
              { value: 'draft', label: 'Draft' },
              { value: 'failed', label: 'Failed' },
            ]} />
            <Btn variant="primary" size="sm" icon={<Icons.Plus size={14} />} onClick={() => addToast('New post modal — coming soon!', 'info')}>
              Add New Post
            </Btn>
          </div>
        </div>

        {/* Calendar grid */}
        <div style={{ background: 'var(--card)', borderRadius: 12, border: '1px solid var(--border)', overflow: 'hidden', flex: 1 }}>
          {/* Day headers */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', borderBottom: '1px solid var(--border)' }}>
            {DAYS.map(d => (
              <div key={d} style={{ padding: '10px 12px', fontSize: 12, fontWeight: 700, color: 'var(--text3)', textAlign: 'center', letterSpacing: '0.05em' }}>{d}</div>
            ))}
          </div>

          {/* Cells */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)' }}>
            {cells.map((day, i) => {
              const key = day ? getDateKey(day) : null;
              const posts = day ? filteredPosts(day) : [];
              const isToday = key === today;
              const isSelected = key === selected;

              return (
                <div
                  key={i}
                  onClick={() => day && setSelected(key)}
                  style={{
                    minHeight: 90, padding: '8px 8px', borderRight: '1px solid var(--border)',
                    borderBottom: '1px solid var(--border)',
                    background: isSelected ? 'rgba(124,58,237,0.08)' : 'transparent',
                    cursor: day ? 'pointer' : 'default',
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={e => { if (day && !isSelected) e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; }}
                  onMouseLeave={e => { if (!isSelected) e.currentTarget.style.background = 'transparent'; }}
                >
                  {day && (
                    <>
                      <div style={{
                        fontSize: 12.5, fontWeight: isToday ? 700 : 400,
                        color: isToday ? '#fff' : day > 25 ? 'var(--text)' : 'var(--text2)',
                        width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center',
                        borderRadius: '50%', background: isToday ? 'var(--purple)' : 'transparent',
                        marginBottom: 4,
                        boxShadow: isToday ? '0 0 10px rgba(124,58,237,0.4)' : 'none',
                      }}>{day}</div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                        {posts.slice(0, 3).map(p => (
                          <div
                            key={p.id}
                            onClick={e => { e.stopPropagation(); setSelectedPost(p); }}
                            style={{
                              padding: '2px 6px', borderRadius: 5, fontSize: 10.5,
                              background: `${platformColor[p.platform]}22`,
                              borderLeft: `2px solid ${platformColor[p.platform]}`,
                              color: 'var(--text2)', whiteSpace: 'nowrap',
                              overflow: 'hidden', textOverflow: 'ellipsis',
                              cursor: 'pointer',
                              transition: 'background 0.15s',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.background = `${platformColor[p.platform]}44`; e.currentTarget.style.color = 'var(--text)'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = `${platformColor[p.platform]}22`; e.currentTarget.style.color = 'var(--text2)'; }}
                          >
                            {p.text.slice(0, 28)}…
                          </div>
                        ))}
                        {posts.length > 3 && <span style={{ fontSize: 10, color: 'var(--text3)', paddingLeft: 4 }}>+{posts.length - 3} more</span>}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Side panel */}
      {selectedPost && (
        <div style={{
          width: 300, background: 'var(--sidebar)', borderLeft: '1px solid var(--border)',
          padding: 20, overflowY: 'auto', flexShrink: 0,
          display: 'flex', flexDirection: 'column', gap: 14,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Post Details</span>
            <button onClick={() => setSelectedPost(null)} style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer' }}>
              <Icons.X size={16} />
            </button>
          </div>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <PlatformPill platform={selectedPost.platform} />
            <Badge variant={statusVariant[selectedPost.status]}>{selectedPost.status}</Badge>
          </div>

          {/* Platform preview */}
          <div style={{
            borderRadius: 10, overflow: 'hidden',
            border: `1px solid ${platformColor[selectedPost.platform]}33`,
          }}>
            <div style={{ background: `${platformColor[selectedPost.platform]}18`, padding: '8px 12px', fontSize: 11, fontWeight: 700, color: platformColor[selectedPost.platform] }}>
              {selectedPost.platform.toUpperCase()} PREVIEW
            </div>
            <div style={{ padding: 12, background: 'rgba(0,0,0,0.2)' }}>
              <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, var(--purple), var(--blue))' }}/>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>Acme Corp</div>
                  <div style={{ fontSize: 10, color: 'var(--text3)' }}>Just now</div>
                </div>
              </div>
              <p style={{ fontSize: 12, lineHeight: 1.6, color: 'var(--text2)' }}>{selectedPost.text}</p>
            </div>
          </div>

          <div>
            <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 5, fontWeight: 600 }}>EDIT POST</div>
            <textarea
              defaultValue={selectedPost.text}
              style={{
                width: '100%', background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--border)', borderRadius: 8,
                padding: 10, color: 'var(--text)', fontSize: 12.5, lineHeight: 1.6,
                outline: 'none', minHeight: 100,
              }}
            />
          </div>

          <div>
            <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 5, fontWeight: 600 }}>SCHEDULED TIME</div>
            <input type="datetime-local" defaultValue="2026-04-26T14:00"
              style={{
                width: '100%', background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--border)', borderRadius: 8,
                padding: '8px 10px', color: 'var(--text)', fontSize: 12.5, outline: 'none',
                fontFamily: "'DM Sans',sans-serif",
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 'auto' }}>
            <Btn variant="primary" size="sm" style={{ width: '100%', justifyContent: 'center' }} icon={<Icons.Send size={13} />}
              onClick={() => { addToast('Post published!', 'success'); setSelectedPost(null); }}>
              Publish Now
            </Btn>
            <Btn variant="secondary" size="sm" style={{ width: '100%', justifyContent: 'center' }}>Save Changes</Btn>
            <Btn variant="danger" size="sm" style={{ width: '100%', justifyContent: 'center' }} icon={<Icons.Trash size={13} />}
              onClick={() => { addToast('Post deleted.', 'info'); setSelectedPost(null); }}>
              Delete Post
            </Btn>
          </div>
        </div>
      )}
    </div>
  );
};

Object.assign(window, { CalendarPage });
