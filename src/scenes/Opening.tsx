import { useRef } from 'react'
import { useScene } from '../hooks/useScene'
import { opening as c } from '../content/acts'

export default function Opening() {
  const r = useRef<HTMLElement>(null)
  useScene(r, g => {
    g.from('.hero h1 span', { yPercent: 110, duration: 1.2, stagger: 0.15, ease: 'power4.out' })
    g.from('.hero .sub, .hero .by', { autoAlpha: 0, y: 20, delay: 0.7, stagger: 0.15 })
    // La pregunta se construye con el scroll, línea por línea
    const tl = g.timeline({ scrollTrigger: { trigger: '.ask', start: 'top top', end: '+=160%', pin: true, scrub: true } })
    tl.from('.ask h2 span', { autoAlpha: 0, yPercent: 40, stagger: 0.6 })
      .from('.ask .lead p', { autoAlpha: 0, y: 30, stagger: 0.7 })
      .to('.ask h2 span:nth-child(3)', { color: 'var(--accent)' }, '<')
      .from('.ask .caution', { autoAlpha: 0, y: 30 })
  })
  return (
    <section id="apertura" ref={r}>
      <div className="hero">
        <h1 aria-label="Tecnofeudalismo">{c.title.map(t => <div className="clip" key={t}><span>{t}</span></div>)}</h1>
        <p className="sub serif">{c.subtitle}</p>
        <p className="by mono">{c.byline}</p>
        <p className="scrollhint mono" aria-hidden>SCROLL ↓</p>
      </div>
      <div className="ask">
        <h2 className="serif">{c.question.map(q => <span key={q}>{q}</span>)}</h2>
        <div className="lead">{c.lead.map(p => <p key={p}>{p}</p>)}</div>
        <p className="caution mono">{c.caution}</p>
      </div>
    </section>
  )
}
