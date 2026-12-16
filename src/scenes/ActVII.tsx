import { useRef } from 'react'
import { useScene } from '../hooks/useScene'
import { actVII as c } from '../content/acts'
import { ImagePanel } from '../components/Placeholder'
import { imageAssets } from '../content/imageAssets'

export default function ActVII() {
  const ref = useRef<HTMLElement>(null)
  useScene(ref, g => {
    g.timeline({ scrollTrigger: { trigger: '.varoufakis-portrait', start: 'top top', end: '+=120%', pin: true, scrub: true } })
      .from('.varoufakis-portrait .ph', { clipPath: 'inset(0 50% 0 50%)' })
      .from('.author-copy > *', { autoAlpha: 0, y: 25, stagger: 0.17 })
    const thesis = g.timeline({ scrollTrigger: { trigger: '.thesis-map', start: 'top top', end: '+=150%', pin: true, scrub: true } })
    thesis.from('.thesis-step', { autoAlpha: 0, x: -32, stagger: 0.22 })
      .from('.thesis-claim', { autoAlpha: 0, y: 25 })
    const lenses = g.timeline({ scrollTrigger: { trigger: '.theory-lenses', start: 'top top', end: '+=150%', pin: true, scrub: true } })
    lenses.from('.lens', { autoAlpha: 0, y: 28, stagger: 0.2 })
      .from('.foucault-note, .historical-caveat', { autoAlpha: 0, y: 24, stagger: 0.18 })
  })

  return (
    <section id="acto-7" ref={ref} className="act act-7">
      <div className="varoufakis-portrait">
        <ImagePanel label={c.portrait} className="ph-varoufakis" asset={imageAssets.varoufakisPortrait} />
        <div className="author-copy">
          <p className="kicker mono">{c.kicker}</p>
          <h2 className="serif">{c.title}</h2>
          <p className="author-byline">{c.byline}</p>
          <p className="author-claim">{c.claim}</p>
        </div>
      </div>
      <div className="thesis-map">
        <p className="kicker mono">El argumento, como circuito</p>
        <div className="thesis-flow">
          {c.circuit.map((step, index) => (
            <article className="thesis-step" key={step[0]}>
              <span className="mono">0{index + 1}</span>
              <h3 className="serif">{step[0]}</h3>
              <p>{step[1]}</p>
            </article>
          ))}
        </div>
        <p className="thesis-claim serif">{c.claim}</p>
      </div>
      <div className="theory-lenses">
        <p className="kicker mono">Tres preguntas, marcos distintos</p>
        <div className="lenses-grid">
          {c.lenses.map(lens => (
            <article className={`lens lens-${lens.color}`} key={lens.name}>
              <h3 className="serif">{lens.name}</h3>
              <p>{lens.question}</p>
            </article>
          ))}
        </div>
        <p className="foucault-note">{c.foucault}</p>
        <p className="historical-caveat mono">{c.caveat}</p>
        <p className="lens-question serif">{c.bridge}</p>
      </div>
    </section>
  )
}