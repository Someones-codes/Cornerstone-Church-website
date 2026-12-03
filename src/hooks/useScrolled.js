import { useState, useEffect } from 'react'

// Custom hook: returns true once the page has scrolled past `threshold` pixels.
// Used by the Navbar (shrinks on scroll) and the Scroll-To-Top button.
function useScrolled(threshold = 20) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > threshold)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    // Cleanup: remove the listener when the component goes away
    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold])

  return scrolled
}

export default useScrolled
