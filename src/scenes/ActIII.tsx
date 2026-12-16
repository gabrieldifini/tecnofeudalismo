import { useRef } from 'react'
import { useScene } from '../hooks/useScene'
import { actIII as c } from '../content/acts'
import { ImagePanel } from '../components/Placeholder'
import { imageAssets } from '../content/imageAssets'

export default function ActIII() {
  const ref = useRef<HTMLElement>(null)
  useScene(ref, g => {
    const tl = g.timeline({ scrollTrigger: { trigger: '.crisis', start: 'top top', end: '+=220%', pin: true, scrub: true } })
    tl.from('.crisis .ph', { clipPath: 'inset(50% 0)' })
      .from('.crisis .intro-copy > *', { autoAlpha: 0, y: 30, stagger: 0.16 })
      .from('.history-stage', { autoAlpha: 0, x: 45, stagger: 0.3 })
      .from('.crisis .caveat, .crisis .bridge', { autoAlpha: 0, y: 25, stagger: 0.2 })
  })

  return (
    <section id="acto-3" ref={ref} className="act act-3">
      <div className="crisis">
        <ImagePanel label={c.image} className="ph-crisis" asset={imageAssets.lehmanBankruptcy} />
        <div className="crisis-shade" />
        <div className="crisis-content">
          <div className="intro-copy">
            <p className="kicker mono">{c.kicker}</p>
            <h2 className="serif">{c.title}</h2>
            <p>{c.intro}</p>
          </div>
          <div className="history-track">
            {c.stages.map((stage, index) => (
              <article className="history-stage" key={stage.date}>
                <span className="mono">{stage.date}</span>
                <h3 className="serif">{stage.title}</h3>
                <p>{stage.text}</p>
                {index === 2 && <p className="definition"><b>Financiarización</b><br />{c.definition.replace('Financiarización: ', '')}</p>}
              </article>
            ))}
          </div>
          <p className="caveat mono">{c.caveat}</p>
          <p className="bridge serif">{c.bridge}</p>
        </div>
      </div>
    </section>
  )
}