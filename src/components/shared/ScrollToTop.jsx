import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      window.requestAnimationFrame(() => {
        const element = document.querySelector(hash)

        if (element) {
          element.scrollIntoView()
          return
        }

        window.scrollTo(0, 0)
      })

      return
    }

    window.scrollTo(0, 0)
  }, [hash, pathname])

  return null
}
