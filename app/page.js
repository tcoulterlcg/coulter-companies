// v2 — from the Claude Design "Coulter Companies v2" revision: sparser, modern
// tech x private-equity restraint. Ink navy + champagne gold, serif headline
// "Built to endure.", minimal copy, Tampa FL as a detail, no skyline.
const INK = '#0B1120'
const INK_DEEP = '#070B14'
const GOLD = '#C9A96A'
const GOLD_LIGHT = '#E3C98F'
const MUTED = '#8B93A3'

const serif = { fontFamily: "'Playfair Display', Georgia, serif" }
const wrap = { maxWidth: 1080, margin: '0 auto', padding: '0 28px' }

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

const VENTURES = [
  { name: 'Roster HQ', status: 'live', href: 'https://rosterhq.vercel.app', logo: true, blurb: 'A franchise command center for sports gamers.' },
  { name: 'Unannounced', status: 'soon', blurb: 'In development.' },
  { name: 'Reserved', status: 'soon', blurb: 'Held for the right idea.' },
]

const VALUES = [
  'Operate, don’t flip.',
  'Small by design.',
  'Long horizon.',
]

export default function Home() {
  return (
    <main style={{ background: INK_DEEP, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <nav style={{ ...wrap, width: '100%', boxSizing: 'border-box', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 36 }}>
        <span style={{ ...serif, fontSize: 24, fontWeight: 600 }}>
          Coulter <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: 600, letterSpacing: '0.34em', color: MUTED, textTransform: 'uppercase', marginLeft: 6 }}>Companies</span>
        </span>
        <div style={{ display: 'flex', gap: 30 }}>
          <a href="#portfolio" style={{ color: MUTED, fontSize: 11, fontWeight: 600, letterSpacing: '0.22em', textDecoration: 'none' }}>PORTFOLIO</a>
          <a href="#approach" style={{ color: MUTED, fontSize: 11, fontWeight: 600, letterSpacing: '0.22em', textDecoration: 'none' }}>APPROACH</a>
        </div>
      </nav>

      <header style={{ ...wrap, width: '100%', boxSizing: 'border-box', paddingTop: 150, paddingBottom: 150 }}>
        <h1 style={{ ...serif, fontSize: 'clamp(52px, 8vw, 96px)', fontWeight: 500, lineHeight: 1.04, letterSpacing: '-0.015em', margin: 0 }}>
          Built to <em style={{ color: GOLD_LIGHT }}>endure</em>.
        </h1>
        <p style={{ color: MUTED, fontSize: 18, margin: '26px 0 0' }}>A private software holding company.</p>
      </header>

      <section id="portfolio" style={{ background: INK, borderTop: '1px solid rgba(201,169,106,0.14)' }}>
        <div style={{ ...wrap, paddingTop: 80, paddingBottom: 80 }}>
          <p style={{ color: GOLD, fontSize: 11, fontWeight: 600, letterSpacing: '0.28em', textTransform: 'uppercase', margin: '0 0 28px' }}>Portfolio</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {VENTURES.map((v) => (
              <a key={v.name} href={v.href || undefined} target={v.href ? '_blank' : undefined} rel={v.href ? 'noreferrer' : undefined}
                style={{
                  display: 'flex', flexDirection: 'column', gap: 12, padding: 28, borderRadius: 4,
                  background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(201,169,106,0.18)',
                  textDecoration: 'none', color: 'inherit',
                }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {v.logo ? <RosterHQLogo size={40} /> : <span style={{ width: 40, height: 40, borderRadius: '50%', border: `1px dashed rgba(139,147,163,0.5)`, display: 'inline-block' }} />}
                  <span style={{
                    fontSize: 9, fontWeight: 600, letterSpacing: '0.18em', padding: '4px 10px', borderRadius: 2,
                    color: v.status === 'live' ? GOLD_LIGHT : MUTED,
                    border: `1px solid ${v.status === 'live' ? 'rgba(227,201,143,0.4)' : 'rgba(139,147,163,0.25)'}`,
                  }}>
                    {v.status === 'live' ? 'LIVE' : 'IN DEVELOPMENT'}
                  </span>
                </div>
                <h3 style={{ ...serif, margin: '4px 0 0', fontSize: 24, fontWeight: 600 }}>{v.name}</h3>
                <p style={{ margin: 0, color: MUTED, fontSize: 14, lineHeight: 1.5 }}>{v.blurb}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" style={{ background: INK_DEEP }}>
        <div style={{ ...wrap, paddingTop: 70, paddingBottom: 80, display: 'flex', gap: 48, flexWrap: 'wrap' }}>
          {VALUES.map((v, i) => (
            <p key={v} style={{ ...serif, margin: 0, fontSize: 21, color: '#DDE1E8' }}>
              <span style={{ color: GOLD, fontSize: 13, marginRight: 12 }}>0{i + 1}</span>{v}
            </p>
          ))}
        </div>
      </section>

      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', marginTop: 'auto' }}>
        <div style={{ ...wrap, padding: '30px 28px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span style={{ color: MUTED, fontSize: 12 }}>&copy; {new Date().getFullYear()} Coulter Companies &middot; Tampa, FL</span>
          <span style={{ color: MUTED, fontSize: 12 }}>hello@coultercompanies.com</span>
        </div>
      </footer>
    </main>
  )
}
