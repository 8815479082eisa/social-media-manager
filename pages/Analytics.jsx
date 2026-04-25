const { useState, useEffect, useRef } = React;

const TOP_POSTS = [
  { id: 1, text: 'Q1 results are in — 40% growth in engagement across all channels this quarter…', platform: 'linkedin', date: 'Apr 7', impressions: 18420, likes: 834, comments: 127, shares: 312, rate: '6.9%' },
  { id: 2, text: '✨ Behind the scenes of our latest product launch. Swipe to see the team…', platform: 'instagram', date: 'Apr 9', impressions: 24100, likes: 2140, comments: 89, shares: 156, rate: '9.9%' },
  { id: 3, text: 'AI adoption in B2B marketing has hit 78% — here\'s what that means…', platform: 'linkedin', date: 'Apr 16', impressions: 15300, likes: 621, comments: 94, shares: 278, rate: '6.5%' },
  { id: 4, text: 'Join us live this Thursday at 3PM EST for our social media masterclass!', platform: 'facebook', date: 'Apr 14', impressions: 9800, likes: 341, comments: 56, shares: 89, rate: '5.0%' },
  { id: 5, text: '7 content hooks that stop the scroll every single time — save this post 📌', platform: 'instagram', date: 'Apr 23', impressions: 31200, likes: 3810, comments: 214, shares: 892, rate: '15.8%' },
];

function LineChart({ canvasRef }) {
  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const existing = Chart.getChart(canvasRef.current);
    if (existing) existing.destroy();
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Apr 1','Apr 5','Apr 9','Apr 13','Apr 17','Apr 21','Apr 25'],
        datasets: [
          { label: 'LinkedIn', data: [4200, 6800, 5100, 9200, 7400, 12100, 15300], borderColor: '#0077B5', backgroundColor: 'rgba(0,119,181,0.08)', tension: 0.4, fill: true, pointRadius: 3 },
          { label: 'Instagram', data: [8100, 11200, 14500, 10800, 18200, 22100, 31200], borderColor: '#E1306C', backgroundColor: 'rgba(225,48,108,0.08)', tension: 0.4, fill: true, pointRadius: 3 },
          { label: 'Facebook', data: [3200, 4100, 5800, 4400, 6100, 7800, 9800], borderColor: '#1877F2', backgroundColor: 'rgba(24,119,242,0.08)', tension: 0.4, fill: true, pointRadius: 3 },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#9898b8', font: { family: 'DM Sans', size: 12 }, boxWidth: 12, padding: 16 } } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#5a5a7a', font: { family: 'DM Sans', size: 11 } } },
          y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#5a5a7a', font: { family: 'DM Sans', size: 11 }, callback: v => v >= 1000 ? `${(v/1000).toFixed(0)}k` : v } },
        },
      },
    });
  }, []);
  return <canvas ref={canvasRef} />;
}

function BarChart({ canvasRef }) {
  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const existing = Chart.getChart(canvasRef.current);
    if (existing) existing.destroy();
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Post', 'Story', 'Reel', 'Carousel'],
        datasets: [
          { label: 'Engagements', data: [12400, 8200, 24600, 15800], backgroundColor: ['rgba(124,58,237,0.7)', 'rgba(59,130,246,0.7)', 'rgba(236,72,153,0.7)', 'rgba(16,185,129,0.7)'], borderRadius: 6 },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#5a5a7a', font: { family: 'DM Sans', size: 12 } } },
          y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#5a5a7a', font: { family: 'DM Sans', size: 11 }, callback: v => `${(v/1000).toFixed(0)}k` } },
        },
      },
    });
  }, []);
  return <canvas ref={canvasRef} />;
}

function PieChart({ canvasRef }) {
  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const existing = Chart.getChart(canvasRef.current);
    if (existing) existing.destroy();
    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Instagram', 'LinkedIn', 'Facebook'],
        datasets: [{ data: [48, 33, 19], backgroundColor: ['rgba(225,48,108,0.85)', 'rgba(0,119,181,0.85)', 'rgba(24,119,242,0.85)'], borderColor: 'var(--card)', borderWidth: 3 }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { color: '#9898b8', font: { family: 'DM Sans', size: 12 }, padding: 16, boxWidth: 12 } },
        },
        cutout: '65%',
      },
    });
  }, []);
  return <canvas ref={canvasRef} />;
}

function Heatmap() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = ['6am', '9am', '12pm', '3pm', '6pm', '9pm'];
  const data = [
    [1,3,5,4,2,1],[2,8,9,7,4,2],[3,7,10,8,5,2],[2,8,9,7,3,1],[3,9,8,6,4,2],[1,2,3,2,1,1],[1,2,3,2,1,1]
  ];
  const max = 10;
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '32px repeat(6, 1fr)', gap: 4, marginBottom: 4 }}>
        <div/>
        {hours.map(h => <div key={h} style={{ fontSize: 10, color: 'var(--text3)', textAlign: 'center' }}>{h}</div>)}
      </div>
      {days.map((d, di) => (
        <div key={d} style={{ display: 'grid', gridTemplateColumns: '32px repeat(6, 1fr)', gap: 4, marginBottom: 4 }}>
          <div style={{ fontSize: 11, color: 'var(--text3)', display: 'flex', alignItems: 'center' }}>{d}</div>
          {data[di].map((v, hi) => {
            const intensity = v / max;
            return (
              <div key={hi} title={`${d} ${hours[hi]}: ${v * 10}% engagement`} style={{
                height: 28, borderRadius: 6,
                background: intensity > 0.7 ? `rgba(124,58,237,${0.4 + intensity * 0.6})` : intensity > 0.4 ? `rgba(59,130,246,${0.2 + intensity * 0.5})` : `rgba(255,255,255,${0.02 + intensity * 0.06})`,
                cursor: 'pointer', transition: 'transform 0.1s',
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              />
            );
          })}
        </div>
      ))}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10 }}>
        <span style={{ fontSize: 10, color: 'var(--text3)' }}>Low</span>
        <div style={{ display: 'flex', gap: 3 }}>
          {[0.05,0.2,0.4,0.65,0.9].map((op, i) => (
            <div key={i} style={{ width: 20, height: 12, borderRadius: 3, background: i > 2 ? `rgba(124,58,237,${op})` : `rgba(59,130,246,${op + 0.1})` }}/>
          ))}
        </div>
        <span style={{ fontSize: 10, color: 'var(--text3)' }}>High</span>
      </div>
    </div>
  );
}

const Analytics = ({ addToast }) => {
  const [dateRange, setDateRange] = useState('Apr 1 – Apr 25, 2026');
  const lineRef = useRef(); const barRef = useRef(); const pieRef = useRef();

  return (
    <div className="fade-in" style={{ padding: 24, overflowY: 'auto', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 800, fontFamily: "'Plus Jakarta Sans',sans-serif", marginBottom: 4 }}>Analytics Dashboard</h2>
          <p style={{ color: 'var(--text2)', fontSize: 14 }}>Performance overview across all connected platforms.</p>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Select value={dateRange} onChange={setDateRange} options={['Apr 1 – Apr 25, 2026', 'Mar 1 – Mar 31, 2026', 'Last 90 days', 'Last 12 months']} />
          <Btn variant="secondary" icon={<Icons.Download size={14} />} onClick={() => addToast('PDF report generation started…', 'info')}>
            Generate PDF Report
          </Btn>
        </div>
      </div>

      {/* KPI row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 16 }}>
        <StatCard label="Total Impressions" value={98420} change={24} icon={<Icons.Eye size={18} />} color="purple" />
        <StatCard label="Total Engagements" value={12840} change={31} icon={<Icons.Heart size={18} />} color="pink" />
        <StatCard label="Follower Growth (net)" value={1284} change={18} icon={<Icons.TrendingUp size={18} />} color="green" />
        <StatCard label="Top Platform" value="Instagram" change={undefined} icon={<IGIcon size={18} />} color="blue" />
      </div>

      {/* Charts row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14, marginBottom: 14 }}>
        <Card style={{ padding: 18 }}>
          <SectionHeader title="Impressions Over Time" subtitle="By platform — last 25 days" />
          <div style={{ height: 220 }}><LineChart canvasRef={lineRef} /></div>
        </Card>
        <Card style={{ padding: 18 }}>
          <SectionHeader title="Engagement by Content Type" />
          <div style={{ height: 220 }}><BarChart canvasRef={barRef} /></div>
        </Card>
      </div>

      {/* Charts row 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 14, marginBottom: 14 }}>
        <Card style={{ padding: 18 }}>
          <SectionHeader title="Traffic by Platform" />
          <div style={{ height: 220 }}><PieChart canvasRef={pieRef} /></div>
        </Card>
        <Card style={{ padding: 18 }}>
          <SectionHeader title="Best Times to Post" subtitle="Based on historical engagement data" />
          <Heatmap />
        </Card>
      </div>

      {/* Top posts table */}
      <Card>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontWeight: 700, fontSize: 14, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Top Performing Posts</div>
          <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>Ranked by engagement rate</div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                {['Post', 'Platform', 'Date', 'Impressions', 'Likes', 'Comments', 'Shares', 'Eng. Rate'].map(h => (
                  <th key={h} style={{ padding: '10px 14px', fontSize: 11, fontWeight: 600, color: 'var(--text3)', textAlign: 'left', whiteSpace: 'nowrap', letterSpacing: '0.04em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TOP_POSTS.map((p, i) => (
                <tr key={p.id} className="hover-row" style={{ borderBottom: i < TOP_POSTS.length - 1 ? '1px solid var(--border)' : 'none' }}>
                  <td style={{ padding: '12px 14px', maxWidth: 240 }}>
                    <div style={{ fontSize: 12.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.text}</div>
                  </td>
                  <td style={{ padding: '12px 14px' }}><PlatformPill platform={p.platform} /></td>
                  <td style={{ padding: '12px 14px', fontSize: 12, color: 'var(--text3)', whiteSpace: 'nowrap' }}>{p.date}</td>
                  <td style={{ padding: '12px 14px', fontSize: 13, fontWeight: 600 }}>{p.impressions.toLocaleString()}</td>
                  <td style={{ padding: '12px 14px', fontSize: 13 }}>{p.likes.toLocaleString()}</td>
                  <td style={{ padding: '12px 14px', fontSize: 13 }}>{p.comments}</td>
                  <td style={{ padding: '12px 14px', fontSize: 13 }}>{p.shares}</td>
                  <td style={{ padding: '12px 14px' }}>
                    <Badge variant={parseFloat(p.rate) > 9 ? 'green' : parseFloat(p.rate) > 5 ? 'blue' : 'default'}>{p.rate}</Badge>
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

Object.assign(window, { Analytics });
