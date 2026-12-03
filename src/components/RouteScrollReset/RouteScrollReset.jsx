import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// React Router keeps your scroll position when you change pages, so clicking
// "About" from the bottom of Home would open About half-way down.
// This component jumps back to the top whenever the URL changes. It renders nothing.
function RouteScrollReset() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return null
}

export default RouteScrollReset
