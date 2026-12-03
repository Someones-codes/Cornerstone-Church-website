import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowUp } from '@fortawesome/free-solid-svg-icons'
import useScrolled from '../../hooks/useScrolled'
import './ScrollToTopButton.css'

function ScrollToTopButton() {
  // Our custom hook from Step 18: true once scrolled more than 400px
  const isVisible = useScrolled(400)

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      className={isVisible ? 'scroll-top visible' : 'scroll-top'}
      onClick={scrollToTop}
      aria-label="Scroll to top"
      tabIndex={isVisible ? 0 : -1}
    >
      <FontAwesomeIcon icon={faArrowUp} />
    </button>
  )
}

export default ScrollToTopButton
