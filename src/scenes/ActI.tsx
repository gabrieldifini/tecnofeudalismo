import { useRef } from 'react'
import { useScene } from '../hooks/useScene'
import { actI as c } from '../content/acts'
import { ImagePanel } from '../components/Placeholder'
import { imageAssets } from '../content/imageAssets'

export default function ActI() {
  const r = useRef<HTMLElement>(null)
  useScene(r, g => {
    // Escena 1: la imagen panorámica oscura se revela con el scroll
    g.timeline({ scrollTrigger: { trigger: '.land', start: 'top top', end: '+=180%', pin: true, scrub: true } })
      .fromTo('.land .ph', { clipPath: 'inset(50%)' }, { clipPath: 'inset(0% 0 0% 0)', ease: 'none' })
      .from('.land .kicker, .land h2', { autoAlpha: 0, y: 40, stagger: 0.2 }, '<0.3')
      .from('.land .intro', { autoAlpha: 0, y: 30 })
      .from('.land .note', { autoAlpha: 0, y: 30 })
    // Escena 2: el contraste se arma fila por fila
    const tl = g.timeline({ scrollTrigger: { trigger: '.cmp', start: 'top top', end: '+=260%', pin: true, scrub: true } })
    tl.from('.cmp .head > div', { autoAlpha: 0, x: i => (i ? 60 : -60), stagger: 0.1 })
    g.utils.toArray<HTMLElement>('.cmp .row').forEach(row => tl.from(row, { autoAlpha: 0, y: 40 }))
    tl.from('.cmp .caveat', { autoAlpha: 0, y: 30 }).from('.cmp .bridge', { autoAlpha: 0, y: 30 })
  })
  return (
    <section id="acto-1" ref={r} className="act act-1">
      <div className="land">
        <ImagePanel label={c.image} asset={imageAssets.feudalLandscape} />
        <div className="veil" />
        <div className="copy">
          <p className="kicker mono">{c.kicker}</p>
          <h2 className="serif">{c.title}</h2>
          <p className="intro">{c.intro}</p>
          <p className="note serif">{c.note}</p>
        </div>
      </div>
      <div className="cmp">
        <div className="head">
          <div><span className="mono">{c.slide.left[1]}</span><h3 className="serif">{c.slide.left[0]}</h3></div>
          <div><span className="mono">{c.slide.right[1]}</span><h3 className="serif">{c.slide.right[0]}</h3></div>
        </div>
        {c.rows.map(([a, b]) => (<div className="row" key={a}><p>{a}</p><p>{b}</p></div>))}
        <p className="caveat mono">{c.caveat}</p>
        <p className="bridge serif">{c.bridge}</p>
      </div>
    </section>
  )
}
