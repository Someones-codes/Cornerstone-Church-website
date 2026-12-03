import Button from '../components/Button/Button'
import SectionTitle from '../components/SectionTitle/SectionTitle'
import MinistryCard from '../components/MinistryCard/MinistryCard'
import GalleryGrid from '../components/GalleryGrid/GalleryGrid'
import CallToAction from '../components/CallToAction/CallToAction'
import serviceTimes from '../data/serviceTimes'
import ministries from '../data/ministries'
import { galleryImages } from '../data/images'
import siteInfo from '../data/siteInfo'
import usePageMeta from '../hooks/usePageMeta'
import './Home.css'

// Hosted church hero image (Unsplash, free to use)
const heroImage =
  'https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1920&q=80'

// CTA section background image (Unsplash, free to use)
const ctaImage =
  'https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&w=1920&q=80'

// Ministries that already have a photo are shown first in the preview.
// As more photos are added, the preview fills up with them automatically.
const previewMinistries = [...ministries]
  .sort((a, b) => Boolean(b.image) - Boolean(a.image))
  .slice(0, 3)

function Home() {
  usePageMeta(
    '',
    'Cornerstone Church in Scottsville, Pietermaritzburg: a dynamic, vibrant family of believers. Join us on Sundays at 9:00 AM.',
  )

  return (
    <div>
      <section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content" data-aos="fade-up">
          <h1>Welcome to {siteInfo.name}</h1>
          <p>{siteInfo.tagline}</p>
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

      <section className="ministries-preview">
        <SectionTitle
          eyebrow="Get Involved"
          title="Our Ministries"
          subtitle="Whatever your age or season of life, there's a place for you to grow, serve, and belong."
        />
        <div className="ministries-grid">
          {previewMinistries.map((ministry) => (
            <MinistryCard
              key={ministry.id}
              title={ministry.title}
              description={ministry.description}
              meetingTime={ministry.meetingTime}
              image={ministry.image}
            />
          ))}
        </div>
        <div className="section-action">
          <Button text="View All Ministries" to="/ministries" variant="primary" />
        </div>
      </section>

      {galleryImages.length > 0 && (
        <section className="gallery-preview">
          <SectionTitle
            eyebrow="Life at Cornerstone"
            title="Our Church Family"
            subtitle="A glimpse of what happens when God's people gather."
          />
          <GalleryGrid images={galleryImages.slice(0, 8)} />
          <div className="section-action">
            <Button text="See More on Facebook" href={siteInfo.facebook} variant="primary" />
          </div>
        </section>
      )}

      <CallToAction
        title="Ready to Take the Next Step?"
        text="We'd love to welcome you this Sunday"
        buttonText="Plan Your Visit"
        buttonTo="/new-here"
        image={ctaImage}
      />
    </div>
  )
}

export default Home
