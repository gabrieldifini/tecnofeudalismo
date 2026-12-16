import { useRef } from 'react'
import { useScene } from '../hooks/useScene'
import { actII as c } from '../content/acts'
import { ImagePanel } from '../components/Placeholder'
import { imageAssets } from '../content/imageAssets'

export default function ActII() {
  const ref = useRef<HTMLElement>(null)
  useScene(ref, g => {
    g.timeline({ scrollTrigger: { trigger: '.marx-portrait', start: 'top top', end: '+=130%', pin: true, scrub: true } })
      .from('.marx-portrait .ph', { clipPath: 'inset(0 50% 0 50%)' })
      .from('.marx-portrait .copy > *', { autoAlpha: 0, y: 28, stagger: 0.18 })
    g.timeline({ scrollTrigger: { trigger: '.industry-floor', start: 'top top', end: '+=100%', pin: true, scrub: true } })
      .from('.industry-floor .ph', { clipPath: 'inset(0 50% 0 50%)' })
      .from('.industry-copy > *', { autoAlpha: 0, y: 28, stagger: 0.2 })
    const map = g.timeline({ scrollTrigger: { trigger: '.mode-map', start: 'top top', end: '+=180%', pin: true, scrub: true } })
    map.from('.mode-map .mode-line', { scaleX: 0, transformOrigin: 'left center' })
      .from('.mode-map .mode-part', { autoAlpha: 0, y: 35, stagger: 0.2 })
      .from('.mode-map .surplus', { autoAlpha: 0, y: 35 })
  })

  return (
    <section id="acto-2" ref={ref} className="act act-2">
      <div className="marx-portrait">
        <ImagePanel label={c.image} className="ph-marx" asset={imageAssets.marxPortrait} />
        <div className="copy">
          <p className="kicker mono">{c.kicker}</p>
          <h2 className="serif">{c.title}</h2>
          <p>{c.intro}</p>
          <p className="marx-pull serif">{c.mode}</p>
        </div>
      </div>
      <div className="industry-floor">
        <ImagePanel label={c.industry.image} className="ph-industry" asset={imageAssets.industrialFactory} />
        <div className="industry-shade" />
        <div className="industry-copy">
          <p className="kicker mono">Revolución industrial</p>
          <h3 className="serif">{c.industry.title}</h3>
          <p>{c.industry.text}</p>
        </div>
      </div>
      <div className="mode-map">
        <p className="kicker mono">Una articulación histórica</p>
        <h3 className="serif">Un sistema no es una máquina.</h3>
        <div className="mode-line" />
        <div className="mode-parts">
          <div className="mode-part">
            <p className="mono">01 / Fuerzas productivas</p>
            <ul>{c.forces.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="mode-part relation-part">
            <p className="mono">02 / Relaciones de producción</p>
            <ul>{c.relations.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
        <div className="surplus">
          <div className="surplus-copy">
            <p className="mono">{c.surplus.title}</p>
            <p>{c.surplus.explanation}</p>
          </div>
          <div className="surplus-equation" aria-label="100 unidades de valor producido menos 40 de salario equivalen a 60 de plusvalor">
            <span><small>{c.surplus.example[0]}</small><b>{c.surplus.example[1]}</b></span>
            <i>−</i>
            <span><small>{c.surplus.example[2]}</small><b>{c.surplus.example[3]}</b></span>
            <i>=</i>
            <span className="surplus-result"><small>{c.surplus.example[4]}</small><b>{c.surplus.example[5]}</b></span>
          </div>
          <p className="mono surplus-caveat">{c.surplus.caveat}</p>
        </div>
        <p className="accumulation">{c.accumulation}</p>
        <p className="bridge serif">{c.bridge}</p>
      </div>
    </section>
  )
}