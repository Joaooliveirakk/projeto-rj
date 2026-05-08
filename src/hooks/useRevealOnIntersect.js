import { useEffect } from 'react'

export function useRevealOnIntersect(
  ref,
  { threshold = 0.1, selector = '.reveal', mode = 'children' } = {},
) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return
          }

          if (mode === 'self') {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
            return
          }

          entry.target.querySelectorAll(selector).forEach((element) => {
            element.classList.add('visible')
          })
          observer.unobserve(entry.target)
        })
      },
      { threshold },
    )

    if (ref?.current) {
      observer.observe(ref.current)
    } else {
      document.querySelectorAll(selector).forEach((element) => {
        observer.observe(element)
      })
    }

    return () => observer.disconnect()
  }, [mode, ref, selector, threshold])
}
