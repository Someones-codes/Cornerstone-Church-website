import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import AOS from 'aos'
import './PageTransition.css'

// Wraps the routes. Using the URL as the `key` makes React rebuild this
// wrapper on every page change, which replays the fade-in animation.
function PageTransition({ children }) {
  const location = useLocation()

  // Tell AOS to look for the new page's animated elements
  useEffect(() => {
    AOS.refresh()
  }, [location.pathname])

  return (
    <div key={location.pathname} className="page-transition">
      {children}
    </div>
  )
}

export default PageTransition
