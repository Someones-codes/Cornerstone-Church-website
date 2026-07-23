import { Link } from 'react-router-dom'
import './Button.css'

function Button({ text, to, variant }) {
  const buttonClass = variant === 'outline' ? 'btn btn-outline' : 'btn btn-primary'

  return (
    <Link to={to} className={buttonClass}>
      {text}
    </Link>
  )
}

export default Button