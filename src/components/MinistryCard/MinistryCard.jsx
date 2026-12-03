import { Link } from 'react-router-dom'
import './MinistryCard.css'

// One ministry. If `image` is null we show a coloured placeholder block instead.
function MinistryCard({ title, description, meetingTime, image }) {
  return (
    <div className="ministry-card" data-aos="fade-up">
      <div className="ministry-card-image">
        {image ? (
          <img
            src={image}
            alt={`${title} at Cornerstone Church`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span>{title}</span>
        )}
      </div>
      <div className="ministry-card-body">
        <h3>{title}</h3>
        <p className="ministry-card-description">{description}</p>
        <p className="ministry-card-meeting">{meetingTime}</p>
        <Link to="/contact" className="ministry-card-link">
          Learn More
        </Link>
      </div>
    </div>
  )
}

export default MinistryCard
