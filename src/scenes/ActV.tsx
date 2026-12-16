import { useRef } from 'react'
import { siApple, siGoogle, siMeta, siNvidia } from 'simple-icons'
import { useScene } from '../hooks/useScene'
import { actV as c } from '../content/acts'
import { ImagePanel } from '../components/Placeholder'
import { imageAssets } from '../content/imageAssets'

const companyMarks = { Google: siGoogle, Apple: siApple, Meta: siMeta, NVIDIA: siNvidia }

function CompanyMark({ name }: { name: string }) {
  const icon = companyMarks[name as keyof typeof companyMarks]
  if (name === 'Microsoft') return <img className="brand-wordmark" src="/images/logos/microsoft.svg" alt="" />
  if (!icon) return null
  return <svg className="brand-symbol" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={icon.path} /></svg>
}

export default function ActV() {
  const ref = useRef<HTMLElement>(null)
  useScene(ref, g => {
    g.timeline({ scrollTrigger: { trigger: '.cloud-intro', start: 'top top', end: '+=140%', pin: true, scrub: true } })
      .from('.cloud-intro .ph', { clipPath: 'inset(50%)' })
      .from('.cloud-intro .cloud-copy > *', { autoAlpha: 0, y: 25, stagger: 0.16 })
    const mechanism = g.timeline({ scrollTrigger: { trigger: '.cloud-mechanism', start: 'top top', end: '+=210%', pin: true, scrub: true } })
    mechanism.from('.cloud-component', { autoAlpha: 0, y: 24, stagger: 0.12 })
      .from('.cloud-core', { scale: 0.7, autoAlpha: 0 })
      .from('.cloud-control', { autoAlpha: 0, scale: 0.85, stagger: 0.08 })
      .from('.network-loop span', { autoAlpha: 0, y: 18, stagger: 0.15 })
      .from('.enclosure-note', { autoAlpha: 0, y: 24 })
  })

  return (
    <section id="acto-5" ref={ref} className="act act-5">
      <div className="cloud-intro">
        <ImagePanel label={c.image} className="ph-cloud" asset={imageAssets.dataCenter} />
        <div className="cloud-intro-shade" />
        <div className="cloud-copy">
          <p className="kicker mono">{c.kicker}</p>
          <h2 className="serif">{c.title}</h2>
          <p>{c.intro}</p>
          <div className="company-line" aria-label="Empresas mencionadas en las fuentes">
            {c.brands.map(name => <span className="company-name mono" key={name}><CompanyMark name={name} />{name !== 'Microsoft' && <span>{name}</span>}</span>)}
          </div>
          <p className="cloud-bridge serif">{c.bridge}</p>
        </div>
      </div>
      <div className="cloud-mechanism">
        <p className="kicker mono">Una infraestructura que organiza relaciones</p>
        <h3 className="serif">No solo almacena. <em>Modula.</em></h3>
        <div className="cloud-system">
          <div className="cloud-components">
            {c.components.map(item => <span className="cloud-component" key={item}>{item}</span>)}
          </div>
          <div className="cloud-core">
            <b className="serif">CAPITAL<br />EN LA NUBE</b>
            {c.controls.map(item => <span className="cloud-control mono" key={item}>{item}</span>)}
          </div>
        </div>
        <div className="network-loop" aria-label={`Efectos de red: ${c.loop.join('; ')}`}>
          {c.loop.map((item, index) => <span key={item}><b>{String(index + 1).padStart(2, '0')}</b>{item}</span>)}
        </div>
        <p className="enclosure-note">{c.enclosure}</p>
      </div>
    </section>
  )
}