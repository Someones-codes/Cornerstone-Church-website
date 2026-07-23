import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInstagram } from '@fortawesome/free-brands-svg-icons'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <h3>Cornerstone Church</h3>
          <p>45 Ridge Road, Scottsville, Pietermaritzburg, South Africa, 3201</p>
        </div>

        <div className="footer-column">
          <h4>Contact</h4>
          <p>
            <a href="tel:+27683075346">068 307 5346</a>
          </p>
          <p>
            <a href="mailto:admin@cornerstoneaog.co.za">admin@cornerstoneaog.co.za</a>
          </p>
          <p>
            <a
              href="https://wa.me/27662358709"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Us
            </a>
          </p>
        </div>

        <div className="footer-column">
          <h4>Follow Us</h4>
          <div className="footer-socials">
            <a
              href="https://www.instagram.com/cornerstonechurchpmb"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Cornerstone Church on Instagram"
            >
              <FontAwesomeIcon icon={faInstagram} />

            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Cornerstone . All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer