import { useRef } from 'react'
import { useScene } from '../hooks/useScene'
import { finale as c } from '../content/acts'

export default function Finale() {
  const ref = useRef<HTMLElement>(null)
  useScene(ref, g => {
    const tl = g.timeline({ scrollTrigger: { trigger: '.final-question', start: 'top top', end: '+=150%', pin: true, scrub: true } })
    tl.from('.final-mark', { scaleY: 0, transformOrigin: 'bottom' })
      .from('.final-summary li', { autoAlpha: 0, y: 25, stagger: 0.22 })
      .from('.final-question h2', { autoAlpha: 0, y: 35 })
      .from('.final-note', { autoAlpha: 0, y: 20 })
  })

  return (
    <section id="final" ref={ref} className="act finale">
      <div className="final-question">
        <span className="final-mark" aria-hidden="true" />
        <p className="kicker mono">Fin / Debate</p>
        <ol className="final-summary">
          {c.summary.map((item, index) => <li key={item}><span className="mono">0{index + 1}</span>{item}</li>)}
        </ol>
        <h2 className="serif">{c.question}</h2>
        <p className="final-note">{c.note}</p>
        <p className="mono end-label">La discusión queda abierta.</p>
      </div>
      <div className="bibliography">
        <p className="kicker mono">Fuentes y lecturas</p>
        <h3 className="serif">Bibliografía</h3>
        <ol>
          {c.bibliography.map(source => <li key={source}>{source}</li>)}
          <li><a href={c.video.url} target="_blank" rel="noreferrer">{c.video.label}</a></li>
        </ol>
        <p className="bibliography-note mono">Las referencias reflejan el apunte, las notas de exposición y la bibliografía del PPTX.</p>
      </div>
    </section>
  )
}