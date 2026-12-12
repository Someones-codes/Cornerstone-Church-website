import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPhone, faEnvelope, faLocationDot } from '@fortawesome/free-solid-svg-icons'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import SectionTitle from '../components/SectionTitle/SectionTitle'
import PageHeader from '../components/PageHeader/PageHeader'
import ContactForm from '../components/ContactForm/ContactForm'
import socials from '../data/socials'
import siteInfo from '../data/siteInfo'
import usePageMeta from '../hooks/usePageMeta'
import headerImage from '../assets/images/backgrounds/contact-header.jpg'
import './Contact.css'

function Contact() {
  usePageMeta(
    'Contact Us',
    'Get in touch with Cornerstone Church at 45 Ridge Road, Scottsville, Pietermaritzburg. Call, WhatsApp, email or send us a message.',
  )

  return (
    <div>
      <PageHeader title="Contact Us" image={headerImage} position="center 40%" />

      <section className="contact-section">
        <SectionTitle eyebrow="Get In Touch" title="We'd Love to Hear From You" />

        <div className="contact-grid">
          <div className="contact-info" data-aos="fade-up">
            <div className="contact-info-item">
              <FontAwesomeIcon icon={faLocationDot} className="contact-icon" />
              <div>
                <h4>Address</h4>
                <p>
                  <a href={siteInfo.directionsUrl} target="_blank" rel="noopener noreferrer">
                    {siteInfo.address}
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <FontAwesomeIcon icon={faPhone} className="contact-icon" />
              <div>
                <h4>Phone</h4>
                <p>
                  <a href={siteInfo.phoneLink}>{siteInfo.phoneDisplay}</a>
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <FontAwesomeIcon icon={faWhatsapp} className="contact-icon" />
              <div>
                <h4>WhatsApp</h4>
                <p>
                  <a href={siteInfo.whatsappLink} target="_blank" rel="noopener noreferrer">
                    {siteInfo.whatsappDisplay}
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <FontAwesomeIcon icon={faEnvelope} className="contact-icon" />
              <div>
                <h4>Email</h4>
                <p>
                  <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
                </p>
              </div>
            </div>

            <div className="contact-socials">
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

          <div className="contact-form-wrapper" data-aos="fade-up">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="map-section" data-aos="fade-up">
        <iframe
          title="Map showing the location of Cornerstone Church"
          src={siteInfo.mapEmbedUrl}
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </div>
  )
}

export default Contact
