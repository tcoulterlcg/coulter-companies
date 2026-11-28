'use client'
// v3 — "space" revamp: starfield, glass pill nav, glowing core with orbiting
// glass tiles, planet-horizon glow, glass cards with cursor spotlight.
import { useEffect, useRef } from 'react'

function RosterHQLogo({ size = 24 }) {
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

const stroke = { fill: 'none', stroke: '#fff', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
const ICONS = {
  code: <svg viewBox="0 0 24 24" {...stroke}><path d="M8 7l-5 5 5 5M16 7l5 5-5 5" /></svg>,
  chart: <svg viewBox="0 0 24 24" {...stroke}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>,
  shield: <svg viewBox="0 0 24 24" {...stroke}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>,
  compass: <svg viewBox="0 0 24 24" {...stroke}><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></svg>,
  layers: <svg viewBox="0 0 24 24" {...stroke}><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /></svg>,
  bolt: <svg viewBox="0 0 24 24" {...stroke}><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></svg>,
  plus: <svg viewBox="0 0 24 24" {...stroke}><path d="M12 5v14M5 12h14" /></svg>,
  lock: <svg viewBox="0 0 24 24" {...stroke}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></svg>,
}

const OUTER = ['rhq', 'code', 'chart', 'shield']
const INNER = ['compass', 'layers', 'bolt']

const VENTURES = [
  { name: 'Roster HQ', status: 'live', href: 'https://rosterhq.vercel.app', icon: <RosterHQLogo size={30} />, blurb: 'A franchise command center for sports gamers.' },
  { name: 'Unannounced', status: 'soon', icon: <span style={{ width: 22, height: 22, display: 'block' }}>{ICONS.lock}</span>, blurb: 'In development. More soon.' },
  { name: 'Reserved', status: 'soon', icon: <span style={{ width: 22, height: 22, display: 'block' }}>{ICONS.plus}</span>, blurb: 'Held for the right idea.' },
]

const STEPS = [
  { title: 'Operate, don’t flip.', body: 'We build and run our products ourselves. No exits on a timer.' },
  { title: 'Small by design.', body: 'Lean teams, sharp tools, and software that earns its keep.' },
  { title: 'Long horizon.', body: 'Decisions measured in decades, not quarters.' },
]

function Starfield() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current
    const ctx = c.getContext('2d')
    let w, h, stars, raf
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const init = () => {
      w = c.width = window.innerWidth * dpr
      h = c.height = window.innerHeight * dpr
      c.style.width = window.innerWidth + 'px'
      c.style.height = window.innerHeight + 'px'
      const n = Math.floor((window.innerWidth * window.innerHeight) / 2600)
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        z: Math.random() * 0.9 + 0.1, r: Math.random() * 1.1 + 0.2,
        t: Math.random() * Math.PI * 2, s: Math.random() * 0.02 + 0.005,
      }))
    }
    const onMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }
    const draw = () => {
      mouse.x += (mouse.tx - mouse.x) * 0.04
      mouse.y += (mouse.ty - mouse.y) * 0.04
      const scroll = window.scrollY * dpr
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) {
        s.t += s.s
        const a = 0.35 + Math.sin(s.t) * 0.35 + s.z * 0.3
        let x = s.x - mouse.x * 24 * s.z * dpr
        let y = (s.y - mouse.y * 24 * s.z * dpr - scroll * s.z * 0.25) % h
        if (y < 0) y += h
        ctx.globalAlpha = Math.max(0, Math.min(1, a))
        ctx.fillStyle = '#fff'
        ctx.beginPath()
        ctx.arc(x, y, s.r * dpr * (0.5 + s.z), 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    init(); draw()
    window.addEventListener('resize', init)
    window.addEventListener('mousemove', onMove)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', init)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])
  return <canvas ref={ref} className="stars" aria-hidden="true" />
}

function Tile({ id, angle }) {
  const rad = (angle * Math.PI) / 180
  return (
    <div className="tile" style={{ left: `${50 + 50 * Math.cos(rad)}%`, top: `${50 + 50 * Math.sin(rad)}%` }}>
      {id === 'rhq' ? <RosterHQLogo size={24} /> : ICONS[id]}
    </div>
  )
}

function Core() {
  const cube = useRef(null)
  useEffect(() => {
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2
      if (cube.current) cube.current.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 22}deg)`
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])
  return (
    <div className="core-wrap" aria-hidden="true">
      <div className="core-rays" />
      <div className="orbit">
        <div className="orbit-ring" />
        {OUTER.map((id, i) => <Tile key={id} id={id} angle={i * 90 - 45} />)}
      </div>
      <div className="orbit reverse">
        <div className="orbit-ring" />
        {INNER.map((id, i) => <Tile key={id} id={id} angle={i * 120 + 30} />)}
      </div>
      <div className="core-glow" />
      <div className="core-cube" ref={cube}><span /></div>
    </div>
  )
}

export default function Home() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } })
    }, { threshold: 0.15 })
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const spotlight = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <main>
      <Starfield />

      <nav className="nav">
        <a href="#top" className="brand"><span className="brand-mark" />COULTER</a>
        <div className="nav-links">
          <a href="#portfolio">Portfolio</a>
          <a href="#approach">Approach</a>
          <a href="#contact">Contact</a>
        </div>
        <a href="mailto:hello@coultercompanies.com" className="nav-cta">Get in touch</a>
      </nav>

      <header className="hero" id="top">
        <div>
          <span className="eyebrow reveal"><i />Private software holding company · Tampa, FL</span>
          <h1 className="headline reveal">Built to <em>endure.</em></h1>
          <p className="sub reveal">We build, own, and operate software companies for the long haul.</p>
          <Core />
        </div>
        <div className="horizon" />
      </header>

      <section className="section" id="portfolio">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow"><i />Portfolio</span>
            <h2>What we’re <em>building.</em></h2>
          </div>
          <div className="grid">
            {VENTURES.map((v) => (
              <a key={v.name} className="card reveal" onMouseMove={spotlight}
                href={v.href || undefined} target={v.href ? '_blank' : undefined} rel={v.href ? 'noreferrer' : undefined}>
                <div className="card-top">
                  <div className="icon-box">{v.icon}</div>
                  <span className={`pill ${v.status === 'live' ? 'live' : ''}`}>
                    {v.status === 'live' && <i />}{v.status === 'live' ? 'Live' : 'In development'}
                  </span>
                </div>
                <h3>{v.name}</h3>
                <p>{v.blurb}</p>
                {v.href && <span className="arrow">↗</span>}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="approach">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow"><i />Approach</span>
            <h2>Three ways we <em>operate.</em></h2>
          </div>
          <div className="steps">
            {STEPS.map((s, i) => (
              <div key={s.title} className="step reveal">
                <div className="num">0{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="container reveal">
          <span className="eyebrow"><i />Contact</span>
          <div><a className="big" href="mailto:hello@coultercompanies.com">hello@coultercompanies.com</a></div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <span>© {new Date().getFullYear()} Coulter Companies · Tampa, FL</span>
          <span>Built to endure.</span>
        </div>
      </footer>
    </main>
  )
}
