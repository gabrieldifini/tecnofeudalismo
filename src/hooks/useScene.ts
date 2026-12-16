import { useLayoutEffect, type RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

/** Ejecuta `build` dentro de un contexto GSAP. Con prefers-reduced-motion, deja todo visible y estático. */
export function useScene(ref: RefObject<HTMLElement>, build: (g: typeof gsap) => void) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => build(gsap), ref)
    mm.add('(prefers-reduced-motion: reduce)', () => { ref.current?.classList.add('static') }, ref)
    return () => mm.revert()
  }, [])
}
export { gsap, ScrollTrigger }
