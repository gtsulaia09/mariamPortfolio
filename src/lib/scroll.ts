/**
 * Smooth in-page navigation matching the prototype's "Scroll to" actions
 * (550 ms, ease-in-out), offset by the fixed navigation bar.
 */
const DURATION = 550

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

let frame = 0

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function navOffset() {
  const value = getComputedStyle(document.documentElement).getPropertyValue('--nav-h')
  return Number.parseFloat(value) || 0
}

export function scrollToY(targetY: number, onDone?: () => void) {
  cancelAnimationFrame(frame)
  const max = document.documentElement.scrollHeight - window.innerHeight
  const to = Math.max(0, Math.min(targetY, max))
  const from = window.scrollY

  if (prefersReducedMotion() || Math.abs(to - from) < 2) {
    window.scrollTo(0, to)
    onDone?.()
    return
  }

  const start = performance.now()
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / DURATION)
    window.scrollTo(0, from + (to - from) * easeInOut(t))
    if (t < 1) frame = requestAnimationFrame(step)
    else onDone?.()
  }
  frame = requestAnimationFrame(step)
}

/**
 * Scroll to the element with the given id. Focus moves to the target (without
 * a second scroll) so keyboard and screen-reader users land in the right place.
 */
export function scrollToSection(id: string, options: { focus?: boolean } = {}) {
  if (id === 'top') {
    scrollToY(0, () => {
      if (options.focus !== false) document.getElementById('top')?.focus({ preventScroll: true })
    })
    return
  }
  const el = document.getElementById(id)
  if (!el) return
  const y = el.getBoundingClientRect().top + window.scrollY - navOffset()
  scrollToY(y, () => {
    if (options.focus === false) return
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  })
}
