import { useRef } from 'react'
import { useScene } from '../hooks/useScene'
import { actVIII as c } from '../content/acts'

export default function ActVIII() {
  const ref = useRef<HTMLElement>(null)
  useScene(ref, g => {
    const debate = g.timeline({ scrollTrigger: { trigger: '.objection-scene', start: 'top top', end: '+=210%', pin: true, scrub: true } })
    debate.from('.objection-heading > *', { autoAlpha: 0, y: 22, stagger: 0.16 })
      .from('.objection-row', { autoAlpha: 0, x: 35, stagger: 0.2 })
      .from('.critics', { autoAlpha: 0, y: 25 })
    const politics = g.timeline({ scrollTrigger: { trigger: '.politics-scene', start: 'top top', end: '+=160%', pin: true, scrub: true } })
    politics.from('.alternative-model', { autoAlpha: 0, y: 25, stagger: 0.18 })
      .from('.political-option', { autoAlpha: 0, scale: 0.92, stagger: 0.1 })
      .from('.political-question', { autoAlpha: 0, y: 25 })
  })

  return (
    <section id="acto-8" ref={ref} className="act act-8">
      <div className="objection-scene">
        <div className="objection-heading">
          <p className="kicker mono">{c.kicker}</p>
          <h2 className="serif">{c.title}</h2>
          <p className="mono">¿Nuevo modo de producción o capitalismo transformado?</p>
        </div>
        <div className="objection-list">
          {c.objections.map((item, index) => (
            <article className="objection-row" key={item.title}>
              <span className="mono">0{index + 1}</span>
              <h3 className="serif">{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className="critics">
          <p className="mono">Lecturas críticas mencionadas en el apunte</p>
          {c.readings.map(reading => <p key={reading.author}><b>{reading.author}</b><br /><i>{reading.title}</i></p>)}
        </div>
      </div>
      <div className="politics-scene">
        <p className="kicker mono">La disputa política</p>
        <h3 className="serif">¿Cómo escapar?</h3>
        <p className="politics-intro">La dependencia atraviesa el trabajo, la comunicación, la educación, el comercio y los servicios. No se resuelve únicamente con decisiones individuales de consumo.</p>
        <div className="alternative-models">
          {c.alternatives.map(model => <article className="alternative-model" key={model.name}><h4 className="serif">{model.name}</h4><p>{model.text}</p></article>)}
        </div>
        <p className="mono political-label">Propiedad, reglas, cooperación</p>
        <div className="political-options">
          {c.options.map((option, index) => <span className="political-option" key={option}><b className="mono">0{index + 1}</b>{option}</span>)}
        </div>
        <p className="political-question serif">{c.alternativesQuestion}</p>
        <p className="political-debate">Regular una plataforma puede limitar abusos sin cambiar la propiedad. Una infraestructura común o cooperativa cuestiona quién controla los medios digitales.</p>
        <p className="political-close serif">{c.question}</p>
      </div>
    </section>
  )
}