import { prefersReducedMotion } from './motion'

const ANCHOR_LINKS = '.VPDocAsideOutline a, .VPLocalNavOutlineDropdown a, .vp-doc a[href^="#"]'

export function installSmoothAnchors() {
  const root = document.documentElement
  let timer = 0

  function release() {
    window.clearTimeout(timer)
    root.classList.remove('sn-smooth-scroll')
    window.removeEventListener('scrollend', release)
  }

  function arm(event: Event) {
    const target = event.target as Element | null
    if (!target?.closest?.(ANCHOR_LINKS)) return
    if (event instanceof KeyboardEvent && event.key !== 'Enter') return
    if (prefersReducedMotion()) return
    root.classList.add('sn-smooth-scroll')
    window.clearTimeout(timer)
    timer = window.setTimeout(release, 1600)
    window.addEventListener('scrollend', release, { once: true })
  }

  document.addEventListener('pointerdown', arm, true)
  document.addEventListener('keydown', arm, true)

  return () => {
    release()
    document.removeEventListener('pointerdown', arm, true)
    document.removeEventListener('keydown', arm, true)
  }
}
