/**
 * useScrollReveal
 *
 * Compositor-thread-only scroll reveal for mobile (< 768px).
 * Desktop uses GSAP — this hook is a no-op there.
 *
 * KEY FIX: rootMargin '0px 0px 120px 0px' expands the detection zone
 * 120px BELOW the visible viewport, so the IntersectionObserver fires
 * BEFORE the element enters the screen. The animation completes by the
 * time the user sees the element — no "snap back" or late-trigger jitter.
 */
import { useEffect } from 'react'

export default function useScrollReveal(deps = []) {
  useEffect(() => {
    if (window.innerWidth >= 768) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0,
        // CRITICAL: Positive bottom margin = observer fires 180px BEFORE
        // the element reaches the viewport. Animation finishes before visible.
        rootMargin: '0px 0px 180px 0px',
      }
    )

    const observe = () => {
      document
        .querySelectorAll('.reveal:not(.is-visible), .reveal-stagger:not(.is-visible)')
        .forEach((el) => observer.observe(el))
    }

    observe()
    const t1 = setTimeout(observe, 200)
    const t2 = setTimeout(observe, 600)

    return () => {
      observer.disconnect()
      clearTimeout(t1)
      clearTimeout(t2)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
