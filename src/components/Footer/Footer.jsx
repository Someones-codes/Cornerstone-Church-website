import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import navLinks from '../../data/navLinks'
import serviceTimes from '../../data/serviceTimes'
import socials from '../../data/socials'
import siteInfo from '../../data/siteInfo'
import './Footer.css'

// Worked out once when the site loads, so the copyright year never goes out of date
const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <h3>{siteInfo.name}</h3>
          <p>{siteInfo.address}</p>
          <div className="footer-socials">
            {socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                <FontAwesomeIcon icon={social.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul className="footer-list">
            {navLinks.map((link) => (
              <li key={link.id}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h4>Service Times</h4>
          <ul className="footer-list">
            {serviceTimes.map((service) => (
              <li key={service.id}>
                {service.day} {service.time}
                <span className="footer-muted"> ({service.label})</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h4>Contact</h4>
          <p>
            <a href={siteInfo.phoneLink}>{siteInfo.phoneDisplay}</a>
          </p>
          <p>
            <a href={siteInfo.whatsappLink} target="_blank" rel="noopener noreferrer">
              WhatsApp: {siteInfo.whatsappDisplay}
            </a>
          </p>
          <p>
            <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; {currentYear} {siteInfo.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
