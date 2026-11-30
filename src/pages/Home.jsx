import Button from '../components/Button/Button'
import SectionTitle from '../components/SectionTitle/SectionTitle'
import serviceTimes from '../data/serviceTimes'
import './Home.css'

// Hosted church hero image (Unsplash — free to use)
const heroImage =
  'https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1920&q=80'

// CTA section background image (Unsplash — free to use)
const ctaImage =
  'https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&w=1920&q=80'

function Home() {
  return (
    <div>
      <section
        className="hero"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content" data-aos="fade-up">
          <h1>Welcome to Cornerstone Church</h1>
          <p>A dynamic, vibrant family of believers in Pietermaritzburg</p>
          <div className="hero-buttons">
            <Button text="Plan Your Visit" to="/new-here" variant="primary" />
            <Button text="Our Ministries" to="/ministries" variant="outline" />
          </div>
        </div>
      </section>

      <section className="welcome">
        <SectionTitle
          eyebrow="Welcome"
          title="You Belong Here"
          subtitle="We are a family of believers empowered by the Holy Spirit to bring hope and transformation to our community."
        />
      </section>

      <section className="about-preview">
        <SectionTitle
          eyebrow="Who We Are"
          title="About Cornerstone Church"
          subtitle="We see this church operating with so much love that people stream in to have their lives radically transformed, and stream out to be mighty instruments in the hands of God."
        />
        <div className="about-preview-button">
          <Button text="Learn More About Us" to="/about" variant="primary" />
        </div>
      </section>

      <section className="service-times">
        <SectionTitle eyebrow="Join Us" title="Service Times" />
        <div className="service-times-grid">
          {serviceTimes.map((service) => (
            <div className="service-card" data-aos="fade-up" key={service.id}>
              <h3>{service.day}</h3>
              <p className="service-time">{service.time}</p>
              <p className="service-label">{service.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        className="cta"
        style={{ backgroundImage: `url(${ctaImage})` }}
      >
        <div className="cta-content" data-aos="fade-up">
          <h2>Ready to Take the Next Step?</h2>
          <p>We'd love to welcome you this Sunday</p>
          <Button text="Plan Your Visit" to="/new-here" variant="outline" />
        </div>
      </section>
    </div>
  )
}

export default Home