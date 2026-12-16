import { useRef } from 'react'
import { useScene } from '../hooks/useScene'
import { actIV as c } from '../content/acts'
import { ImagePanel } from '../components/Placeholder'
import { imageAssets } from '../content/imageAssets'

export default function ActIV() {
  const ref = useRef<HTMLElement>(null)
  useScene(ref, g => {
    const tl = g.timeline({ scrollTrigger: { trigger: '.pandemic', start: 'top top', end: '+=180%', pin: true, scrub: true } })
    tl.from('.pandemic .ph', { clipPath: 'inset(50%)', scale: 1.12, filter: 'grayscale(1)' })
      .from('.pandemic .pandemic-copy > *', { autoAlpha: 0, y: 25, stagger: 0.15 })
      .from('.physical-side li', { autoAlpha: 0, x: -25, stagger: 0.12 })
      .from('.digital-side li', { autoAlpha: 0, x: 25, stagger: 0.12 })
      .from('.pandemic-note, .pandemic-bridge', { autoAlpha: 0, y: 24, stagger: 0.18 })
  })

  return (
    <section id="acto-4" ref={ref} className="act act-4">
      <div className="pandemic">
        <ImagePanel label={c.image} className="ph-pandemic" asset={imageAssets.covidStreet} />
        <div className="pandemic-overlay" />
        <div className="pandemic-copy">
          <p className="kicker mono">{c.kicker}</p>
          <h2 className="serif">{c.title}</h2>
          <p>{c.intro}</p>
          <div className="pandemic-contrast">
            <div className="physical-side">
              <p className="mono">{c.physical.label}</p>
              <ul>{c.physical.items.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
            <div className="digital-side">
              <p className="mono">{c.digital.label}</p>
              <ul>{c.digital.items.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
          <p className="pandemic-note">{c.note}</p>
          <p className="pandemic-bridge serif">{c.bridge}</p>
        </div>
      </div>
    </section>
  )
}