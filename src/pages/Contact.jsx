import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPhone, faEnvelope, faLocationDot } from '@fortawesome/free-solid-svg-icons'
import { faWhatsapp, faInstagram } from '@fortawesome/free-brands-svg-icons'
import SectionTitle from '../components/SectionTitle/SectionTitle'
import ContactForm from '../components/ContactForm/ContactForm'
import './Contact.css'

function Contact() {
  return (
    <div>
      <section className="page-header">
        <div data-aos="fade-up">
          <h1>Contact Us</h1>
        </div>
      </section>

      <section className="contact-section">
        <SectionTitle
          eyebrow="Get In Touch"
          title="We'd Love to Hear From You"
        />

        <div className="contact-grid">
          <div className="contact-info" data-aos="fade-up">
            <div className="contact-info-item">
              <FontAwesomeIcon icon={faLocationDot} className="contact-icon" />
              <div>
                <h4>Address</h4>
                <p>45 Ridge Road, Scottsville, Pietermaritzburg, South Africa, 3201</p>
              </div>
            </div>

            <div className="contact-info-item">
              <FontAwesomeIcon icon={faPhone} className="contact-icon" />
              <div>
                <h4>Phone</h4>
                <p><a href="tel:+27683075346">068 307 5346</a></p>
              </div>
            </div>

            <div className="contact-info-item">
              <FontAwesomeIcon icon={faWhatsapp} className="contact-icon" />
              <div>
                <h4>WhatsApp</h4>
                <p>
                  <a href="https://wa.me/27662358709" target="_blank" rel="noopener noreferrer">
                    +27 66 235 8709
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <FontAwesomeIcon icon={faEnvelope} className="contact-icon" />
              <div>
                <h4>Email</h4>
                <p><a href="mailto:admin@cornerstoneaog.co.za">admin@cornerstoneaog.co.za</a></p>
              </div>
            </div>

            <div className="contact-socials">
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

          <div className="contact-form-wrapper" data-aos="fade-up">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="map-section" data-aos="fade-up">
        <iframe
          title="Cornerstone Church Location"
          src="https://www.google.com/maps?q=45+Ridge+Road,+Scottsville,+Pietermaritzburg,+3201&output=embed"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </div>
  )
}

export default Contact