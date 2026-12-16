import { useRef } from 'react'
import { useScene } from '../hooks/useScene'
import { actVI as c } from '../content/acts'

export default function ActVI() {
  const ref = useRef<HTMLElement>(null)
  useScene(ref, g => {
    const map = g.timeline({ scrollTrigger: { trigger: '.platform-map', start: 'top top', end: '+=210%', pin: true, scrub: true } })
    map.from('.platform-map .map-title > *', { autoAlpha: 0, y: 24, stagger: 0.14 })
      .from('.class-node', { autoAlpha: 0, y: 30, stagger: 0.18 })
      .from('.class-overlap', { autoAlpha: 0, y: 20 })
    const caseStudy = g.timeline({ scrollTrigger: { trigger: '.amazon-scene', start: 'top top', end: '+=180%', pin: true, scrub: true } })
    caseStudy.from('.amazon-role', { autoAlpha: 0, scale: 0.88, stagger: 0.12 })
      .from('.amazon-explanation, .amazon-question', { autoAlpha: 0, y: 25, stagger: 0.2 })
      .from('.economic-distinction', { autoAlpha: 0, x: 35, stagger: 0.2 })
      .from('.economic-caveat, .user-labor', { autoAlpha: 0, y: 22, stagger: 0.2 })
  })

  return (
    <section id="acto-6" ref={ref} className="act act-6">
      <div className="platform-map">
        <div className="map-title">
          <p className="kicker mono">{c.kicker}</p>
          <h2 className="serif">{c.title}</h2>
          <p>{c.intro}</p>
        </div>
        <div className="class-map">
          {c.actors.map((actor, index) => (
            <article className={`class-node class-node-${index + 1}`} key={actor.name}>
              <span className="mono">0{index + 1}</span>
              <h3 className="serif">{actor.name}</h3>
              <p>{actor.role}</p>
            </article>
          ))}
        </div>
        <p className="class-overlap mono">{c.overlap}</p>
      </div>
      <div className="amazon-scene">
        <div className="amazon-heading">
          <p className="kicker mono">Un ejemplo concreto</p>
          <h3 className="serif">{c.amazon.title}</h3>
          <p>{c.amazon.text}</p>
        </div>
        <div className="amazon-roles">
          {c.amazon.roles.map((role, index) => <span className="amazon-role" key={role}><b className="mono">0{index + 1}</b>{role}</span>)}
        </div>
        <p className="amazon-question serif">{c.amazon.question}</p>
        <div className="economic-distinction-wrap">
          {c.distinction.map(item => (
            <div className="economic-distinction" key={item.name}>
              <p className="mono">{item.name}</p>
              <h4 className="serif">{item.name === 'Beneficio' ? 'Producir y vender' : 'Controlar el acceso'}</h4>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
        <p className="economic-caveat mono">{c.caveat}</p>
        <p className="user-labor">{c.users}</p>
        <p className="act-6-bridge serif">{c.bridge}</p>
      </div>
    </section>
  )
}