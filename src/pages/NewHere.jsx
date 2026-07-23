import SectionTitle from '../components/SectionTitle/SectionTitle'
import Button from '../components/Button/Button'
import FAQAccordion from '../components/FAQAccordion/FAQAccordion'
import serviceTimes from '../data/serviceTimes'
import faqs from '../data/faqs'
import './NewHere.css'

function NewHere() {
  return (
    <div>
      <section className="page-header">
        <div data-aos="fade-up">
          <h1>New Here?</h1>
          <p>We're so glad you're thinking of joining us</p>
        </div>
      </section>

      <section className="expect-section">
        <SectionTitle
          eyebrow="What to Expect"
          title="Your First Visit"
          subtitle="We know visiting somewhere new can feel daunting. Here's everything you need to know before you come."
        />
        <div className="expect-grid">
          <div className="expect-card" data-aos="fade-up">
            <h3>Service Times</h3>
            <ul>
              {serviceTimes.map((service) => (
                <li key={service.id}>
                  {service.day} — {service.time} ({service.label})
                </li>
              ))}
            </ul>
          </div>
          <div className="expect-card" data-aos="fade-up">
            <h3>Parking</h3>
            <p>Free on-site parking is available for all visitors.</p>
          </div>
          <div className="expect-card" data-aos="fade-up">
            <h3>Children's Church</h3>
            <p>
              Our Kids Church program runs during the morning service, so
              your little ones are cared for while you attend.
            </p>
          </div>
        </div>
      </section>

      <section className="faq-section">
        <SectionTitle eyebrow="Questions" title="Frequently Asked Questions" />
        <FAQAccordion faqs={faqs} />
      </section>

      <section className="cta">
        <div className="cta-content" data-aos="fade-up">
          <h2>We Can't Wait to Meet You</h2>
          <p>Reach out and let us know you're planning to visit</p>
          <Button text="Get In Touch" to="/contact" variant="outline" />
        </div>
      </section>
    </div>
  )
}

export default NewHere