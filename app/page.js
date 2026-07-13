// Design direction from the Claude Design "Coulter Companies landing page"
// project (31d6c436): Downtown Tampa dusk — deep ink navy, champagne gold,
// editorial serif headlines, skyline silhouette, institutional PE tone.
const INK = '#0B1120'
const INK_DEEP = '#070B14'
const GOLD = '#C9A96A'
const GOLD_LIGHT = '#E3C98F'
const MUTED = '#8B93A3'

const serif = { fontFamily: "'Playfair Display', Georgia, serif" }
const wrap = { maxWidth: 1120, margin: '0 auto', padding: '0 28px' }
const eyebrow = {
  display: 'flex', alignItems: 'center', gap: 14,
  color: GOLD, fontSize: 12, fontWeight: 600, letterSpacing: '0.28em', textTransform: 'uppercase',
}
const rule = { display: 'inline-block', width: 44, height: 1, background: GOLD }

function RosterHQLogo({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="rhqGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#6d28d9" />
        </linearGradient>
      </defs>
      <circle cx="256" cy="256" r="248" fill="url(#rhqGrad)" />
      <rect x="150" y="214" width="94" height="30" rx="15" fill="#ddd6fe" />
      <rect x="150" y="272" width="58" height="30" rx="15" fill="#ddd6fe" opacity="0.6" />
      <text x="326" y="268" dominantBaseline="central" textAnchor="middle"
        fontFamily="'Arial Black', Impact, sans-serif" fontWeight="900" fontStyle="italic" fontSize="296"
        fill="#ffffff">R</text>
    </svg>
  )
}

// Downtown Tampa silhouette rendered as a lightweight inline SVG.
function Skyline() {
  const b = (x, w, h) => <rect key={x} x={x} y={200 - h} width={w} height={h} fill="#101830" />
  return (
    <svg viewBox="0 0 1200 200" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: 180 }}>
      {[
        b(0, 60, 70), b(70, 42, 110), b(120, 55, 88), b(185, 34, 140), b(228, 62, 96),
        b(300, 48, 158), b(356, 30, 120), b(394, 70, 104), b(472, 44, 170), b(524, 58, 128),
        b(590, 38, 186), b(636, 66, 112), b(710, 46, 148), b(764, 60, 92), b(832, 40, 132),
        b(880, 72, 106), b(960, 50, 150), b(1018, 44, 84), b(1070, 62, 118), b(1140, 60, 76),
      ]}
      <rect x="596" y="8" width="4" height="10" fill={GOLD} opacity="0.9" />
      <rect x="478" y="24" width="3" height="8" fill={GOLD} opacity="0.6" />
    </svg>
  )
}

const VENTURES = [
  {
    name: 'Roster HQ',
    status: 'live',
    href: 'https://rosterhq.vercel.app',
    logo: true,
    blurb: 'A franchise & dynasty command center for sports gamers — live player databases across EA FC, College Football, and MLB The Show, roster analytics, and transfer intelligence.',
  },
  { name: 'Unannounced', status: 'soon', blurb: 'The next focused product under the Coulter Companies umbrella. In development.' },
  { name: 'Reserved', status: 'soon', blurb: 'Capacity held for the right idea. New ventures are always in the pipeline.' },
]

const VALUES = [
  ['Operate, don’t flip', 'We build products meant to compound for decades, not exit in quarters.'],
  ['Small by design', 'A deliberately concentrated portfolio. Every venture earns full attention.'],
  ['Tampa rooted', 'Headquartered in Downtown Tampa, invested in the Gulf Coast’s rise.'],
]

export default function Home() {
  return (
    <main>
      {/* Nav */}
      <nav style={{ ...wrap, display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 34, paddingBottom: 12 }}>
        <span style={{ ...serif, fontSize: 26, fontWeight: 600 }}>
          Coulter <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.34em', color: MUTED, textTransform: 'uppercase', marginLeft: 6 }}>Companies</span>
        </span>
        <div style={{ display: 'flex', gap: 34 }}>
          <a href="#portfolio" style={{ color: '#C8CDD8', fontSize: 12, fontWeight: 600, letterSpacing: '0.22em', textDecoration: 'none' }}>PORTFOLIO</a>
          <a href="#approach" style={{ color: '#C8CDD8', fontSize: 12, fontWeight: 600, letterSpacing: '0.22em', textDecoration: 'none' }}>APPROACH</a>
        </div>
      </nav>

      {/* Hero */}
      <header style={{ background: `linear-gradient(180deg, ${INK_DEEP} 0%, ${INK} 55%, #0D1526 100%)`, position: 'relative' }}>
        <div style={{ ...wrap, paddingTop: 110, paddingBottom: 0 }}>
          <p style={eyebrow}><span style={rule} />A Private Holding Company &middot; Downtown Tampa</p>
          <h1 style={{ ...serif, fontSize: 'clamp(46px, 7.2vw, 88px)', fontWeight: 600, lineHeight: 1.06, letterSpacing: '-0.015em', margin: '26px 0 0', maxWidth: 900 }}>
            Enduring software,<br />
            built on the <em style={{ color: GOLD_LIGHT, fontWeight: 500 }}>Gulf Coast</em>.
          </h1>
          <p style={{ color: MUTED, fontSize: 19, lineHeight: 1.65, maxWidth: 560, margin: '30px 0 0' }}>
            Coulter Companies acquires, builds, and operates software products designed to last decades &mdash; not quarters.
          </p>
        </div>
        <div style={{ marginTop: 60, opacity: 0.95 }}><Skyline /></div>
      </header>

      {/* Portfolio */}
      <section id="portfolio" style={{ background: INK_DEEP }}>
        <div style={{ ...wrap, paddingTop: 96, paddingBottom: 90 }}>
          <p style={eyebrow}><span style={rule} />Portfolio</p>
          <h2 style={{ ...serif, fontSize: 40, fontWeight: 600, margin: '18px 0 40px' }}>What we own &amp; operate</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 22 }}>
            {VENTURES.map((v) => (
              <a key={v.name} href={v.href || undefined} target={v.href ? '_blank' : undefined} rel={v.href ? 'noreferrer' : undefined}
                style={{
                  display: 'flex', flexDirection: 'column', gap: 14, padding: 30, borderRadius: 4,
                  background: 'linear-gradient(165deg, rgba(201,169,106,0.07), rgba(255,255,255,0.015))',
                  border: '1px solid rgba(201,169,106,0.22)', textDecoration: 'none', color: 'inherit',
                }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {v.logo ? <RosterHQLogo size={46} /> : <span style={{ width: 46, height: 46, borderRadius: '50%', border: `1px dashed ${MUTED}`, display: 'inline-block' }} />}
                  <span style={{
                    fontSize: 10, fontWeight: 600, letterSpacing: '0.18em', padding: '5px 12px', borderRadius: 2,
                    color: v.status === 'live' ? GOLD_LIGHT : MUTED,
                    border: `1px solid ${v.status === 'live' ? 'rgba(227,201,143,0.45)' : 'rgba(139,147,163,0.3)'}`,
                  }}>
                    {v.status === 'live' ? '● LIVE' : 'IN DEVELOPMENT'}
                  </span>
                </div>
                <h3 style={{ ...serif, margin: 0, fontSize: 27, fontWeight: 600 }}>{v.name}</h3>
                <p style={{ margin: 0, color: MUTED, fontSize: 15, lineHeight: 1.6 }}>{v.blurb}</p>
                {v.href && <span style={{ color: GOLD, fontSize: 12, fontWeight: 600, letterSpacing: '0.16em' }}>VISIT SITE &rarr;</span>}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" style={{ background: INK, borderTop: '1px solid rgba(201,169,106,0.14)' }}>
        <div style={{ ...wrap, paddingTop: 90, paddingBottom: 90 }}>
          <p style={eyebrow}><span style={rule} />Approach</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 40, marginTop: 34 }}>
            {VALUES.map(([title, body], i) => (
              <div key={title}>
                <p style={{ ...serif, color: GOLD_LIGHT, fontSize: 15, fontStyle: 'italic', margin: 0 }}>0{i + 1}</p>
                <h3 style={{ ...serif, fontSize: 24, fontWeight: 600, margin: '10px 0 12px' }}>{title}</h3>
                <p style={{ color: MUTED, fontSize: 15, lineHeight: 1.65, margin: 0 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: INK_DEEP, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ ...wrap, padding: '34px 28px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <span style={{ color: MUTED, fontSize: 13 }}>&copy; {new Date().getFullYear()} Coulter Companies &middot; Downtown Tampa, Florida</span>
          <span style={{ ...serif, color: GOLD, fontSize: 13, fontStyle: 'italic' }}>Built for the long run.</span>
        </div>
      </footer>
    </main>
  )
}
