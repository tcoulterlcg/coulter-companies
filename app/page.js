const styles = {
  wrap: { maxWidth: 1080, margin: '0 auto', padding: '0 24px' },
  eyebrow: { color: '#8b8b93', fontSize: 12, fontWeight: 600, letterSpacing: '0.22em', textTransform: 'uppercase' },
  card: {
    background: 'linear-gradient(160deg, rgba(255,255,255,0.055), rgba(255,255,255,0.015))',
    border: '1px solid rgba(255,255,255,0.09)',
    borderRadius: 18,
    padding: 28,
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  chipLive: {
    alignSelf: 'flex-start', fontSize: 11, fontWeight: 600, letterSpacing: '0.08em',
    padding: '4px 10px', borderRadius: 999, color: '#4ade80',
    background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.25)',
  },
  chipSoon: {
    alignSelf: 'flex-start', fontSize: 11, fontWeight: 600, letterSpacing: '0.08em',
    padding: '4px 10px', borderRadius: 999, color: '#8b8b93',
    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
  },
}

const VENTURES = [
  {
    name: 'Roster HQ',
    status: 'live',
    href: 'https://rosterhq.vercel.app',
    blurb: 'A franchise and dynasty command center for sports gamers — live player databases across EA FC, College Football, and MLB The Show, roster analytics, and photo-powered imports.',
  },
  {
    name: 'Next Venture',
    status: 'soon',
    blurb: 'In development. The next focused product under the Coulter Companies umbrella.',
  },
  {
    name: 'Future Venture',
    status: 'soon',
    blurb: 'Reserved. New ideas are always in the pipeline.',
  },
]

export default function Home() {
  return (
    <main>
      <div style={{ ...styles.wrap, paddingTop: 96, paddingBottom: 64 }}>
        <p style={styles.eyebrow}>Holding Company</p>
        <h1 style={{ fontSize: 'clamp(44px, 7vw, 76px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.02, margin: '14px 0 0' }}>
          Coulter<br />
          <span style={{
            background: 'linear-gradient(90deg, #a78bfa, #7c3aed)',
            WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
          }}>Companies</span>
        </h1>
        <p style={{ color: '#b9b9c1', fontSize: 19, lineHeight: 1.6, maxWidth: 560, marginTop: 24 }}>
          We build and operate focused software products. Small portfolio, high standards, long horizon.
        </p>
      </div>

      <div style={{ ...styles.wrap, paddingBottom: 96 }}>
        <p style={{ ...styles.eyebrow, marginBottom: 18 }}>Portfolio</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18 }}>
          {VENTURES.map((v) => (
            <a
              key={v.name}
              href={v.href || undefined}
              target={v.href ? '_blank' : undefined}
              rel={v.href ? 'noreferrer' : undefined}
              style={{ ...styles.card, textDecoration: 'none', color: 'inherit', cursor: v.href ? 'pointer' : 'default' }}
            >
              <span style={v.status === 'live' ? styles.chipLive : styles.chipSoon}>
                {v.status === 'live' ? '● LIVE' : 'IN DEVELOPMENT'}
              </span>
              <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: '-0.01em' }}>{v.name}</h2>
              <p style={{ margin: 0, color: '#9d9da6', fontSize: 15, lineHeight: 1.55 }}>{v.blurb}</p>
              {v.href && <span style={{ color: '#a78bfa', fontSize: 14, fontWeight: 600, marginTop: 6 }}>Visit site →</span>}
            </a>
          ))}
        </div>
      </div>

      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ ...styles.wrap, padding: '28px 24px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span style={{ color: '#7b7b83', fontSize: 13 }}>© {new Date().getFullYear()} Coulter Companies</span>
          <span style={{ color: '#7b7b83', fontSize: 13 }}>Built for the long run.</span>
        </div>
      </footer>
    </main>
  )
}
