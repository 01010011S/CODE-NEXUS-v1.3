import { useEffect } from 'react'

export function PointerMotion() {
  useEffect(() => {
    const pointer = window.matchMedia('(pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!pointer.matches || reducedMotion.matches) return

    let frame = 0
    const move = (event: PointerEvent) => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`)
        document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`)
        frame = 0
      })
    }

    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      if (frame) window.cancelAnimationFrame(frame)
      document.documentElement.style.removeProperty('--pointer-x')
      document.documentElement.style.removeProperty('--pointer-y')
    }
  }, [])

  return null
}
