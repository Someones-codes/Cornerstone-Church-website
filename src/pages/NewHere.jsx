import SectionTitle from '../components/SectionTitle/SectionTitle'
import PageHeader from '../components/PageHeader/PageHeader'
import Button from '../components/Button/Button'
import CallToAction from '../components/CallToAction/CallToAction'
import FAQAccordion from '../components/FAQAccordion/FAQAccordion'
import serviceTimes from '../data/serviceTimes'
import faqs from '../data/faqs'
import siteInfo from '../data/siteInfo'
import usePageMeta from '../hooks/usePageMeta'
import ctaImage from '../assets/images/backgrounds/new-here-cta.jpg'
import headerImage from '../assets/images/backgrounds/new-here-header.jpg'
import './NewHere.css'

function NewHere() {
  usePageMeta(
    'New Here?',
    'Planning your first visit to Cornerstone Church? Find service times, directions, parking, children\'s church and answers to common questions.',
  )

  return (
    <div>
      <PageHeader
        title="New Here?"
        subtitle="We're so glad you're thinking of joining us"
        image={headerImage}
        position="center 40%"
      />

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
                  {service.day} {service.time} ({service.label})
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
          <div className="expect-card" data-aos="fade-up">
            <h3>Find Us</h3>
            <p>{siteInfo.address}</p>
            <div className="expect-card-action">
              <Button text="Get Directions" href={siteInfo.directionsUrl} variant="primary" />
            </div>
          </div>
        </div>
      </section>

      <section className="faq-section">
        <SectionTitle eyebrow="Questions" title="Frequently Asked Questions" />
        <FAQAccordion faqs={faqs} />
      </section>

      <CallToAction
        title="We Can't Wait to Meet You"
        text="Reach out and let us know you're planning to visit"
        buttonText="Get In Touch"
        buttonTo="/contact"
        image={ctaImage}
      />
    </div>
  )
}

export default NewHere
