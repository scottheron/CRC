import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Scroll to the top (or to the #hash target) whenever the route changes. */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}
