import { useEffect, useState } from 'react'
import { chapters } from '../content/scenes'
import { gsap, ScrollTrigger } from '../hooks/useScene'

export default function Chrome() {
  const [active, setActive] = useState(chapters[0].id)
  useEffect(() => {
    const bar = document.querySelector<HTMLElement>('.progress > i')!
    const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => gsap.set(bar, { scaleX: s.progress }) })
    const secs = chapters.map(c => ScrollTrigger.create({
      trigger: `#${c.id}`, start: 'top 55%', end: 'bottom 55%', onToggle: s => s.isActive && setActive(c.id),
    }))
    return () => { st.kill(); secs.forEach(s => s.kill()) }
  }, [])
  return (
    <>
      <div className="progress" aria-hidden><i /></div>
      <nav className="chapters" aria-label="Capítulos">
        {chapters.map(c => (
          <a key={c.id} href={`#${c.id}`} title={c.label} aria-current={active === c.id ? 'true' : undefined}>
            <span className="mono">{c.n}</span><b>{c.label}</b>
          </a>
        ))}
      </nav>
    </>
  )
}
