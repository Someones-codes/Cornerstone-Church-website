import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Button.css'

// Reusable button.
//   to="/page"      -> navigates inside the site (React Router)
//   href="https://" -> opens an outside link in a new tab
//   variant="primary" | "outline"
// Clicking creates a "ripple" animation that grows from the click point.
function Button({ text, to, href, variant = 'primary' }) {
  const [ripples, setRipples] = useState([])
  const className = variant === 'outline' ? 'btn btn-outline' : 'btn btn-primary'

  function addRipple(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)
    // event.detail is 0 when activated by keyboard (Enter), so we centre the ripple
    const fromKeyboard = event.detail === 0
    const clickX = fromKeyboard ? rect.width / 2 : event.clientX - rect.left
    const clickY = fromKeyboard ? rect.height / 2 : event.clientY - rect.top

    setRipples((current) => [
      ...current,
      { id: Date.now() + Math.random(), size, x: clickX - size / 2, y: clickY - size / 2 },
    ])
  }

  function removeRipple(id) {
    setRipples((current) => current.filter((ripple) => ripple.id !== id))
  }

  const rippleElements = ripples.map((ripple) => (
    <span
      key={ripple.id}
      className="btn-ripple"
      style={{ width: ripple.size, height: ripple.size, left: ripple.x, top: ripple.y }}
      onAnimationEnd={() => removeRipple(ripple.id)}
      aria-hidden="true"
    />
  ))

  if (href) {
    return (
      <a
        href={href}
        className={className}
        onClick={addRipple}
        target="_blank"
        rel="noopener noreferrer"
      >
        {text}
        {rippleElements}
      </a>
    )
  }

  return (
    <Link to={to} className={className} onClick={addRipple}>
      {text}
      {rippleElements}
    </Link>
  )
}

export default Button
