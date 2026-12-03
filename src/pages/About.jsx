import SectionTitle from '../components/SectionTitle/SectionTitle'
import PageHeader from '../components/PageHeader/PageHeader'
import LeaderCard from '../components/LeaderCard/LeaderCard'
import coreValues from '../data/coreValues'
import leaders from '../data/leaders'
import usePageMeta from '../hooks/usePageMeta'
import aboutHeaderImage from '../assets/images/backgrounds/about-header.jpg'
import './About.css'

function About() {
  usePageMeta(
    'About Us',
    'Learn about the vision, mission, beliefs and core values of Cornerstone Church in Scottsville, Pietermaritzburg.',
  )

  return (
    <div>
      <PageHeader
        title="About Cornerstone Church"
        subtitle="A dynamic, vibrant family of believers"
        image={aboutHeaderImage}
      />

      <section className="story">
        <SectionTitle eyebrow="Our Story" title="How We Began" />
        <p className="story-text" data-aos="fade-up">
          Cornerstone Church was founded on a desire to see lives radically
          transformed by the power of God. What began as a small gathering has
          grown into a dynamic, vibrant family of believers in Scottsville,
          Pietermaritzburg.
        </p>
      </section>

      <section className="vision-mission">
        <div className="vm-card" data-aos="fade-up">
          <h3>Our Vision</h3>
          <p>
            To be a formidable light in the darkness, running boldly into our
            community with the love and power of the Holy Spirit.
          </p>
        </div>
        <div className="vm-card" data-aos="fade-up">
          <h3>Our Mission</h3>
          <p>
            To see people's lives radically transformed and released as mighty
            instruments in the hands of God, reaching the remotest parts of
            the earth.
          </p>
        </div>
      </section>

      <section className="statement-faith">
        <SectionTitle eyebrow="What We Believe" title="Statement of Faith" />
        <p className="story-text" data-aos="fade-up">
          We believe in one God, eternally existing in three persons: Father,
          Son, and Holy Spirit. We believe in the full authority of Scripture,
          salvation through faith in Jesus Christ, and the ongoing work of the
          Holy Spirit in the life of every believer.
        </p>
      </section>

      <section className="core-values">
        <SectionTitle eyebrow="What Drives Us" title="Our Core Values" />
        <div className="core-values-grid">
          {coreValues.map((value) => (
            <div className="value-card" data-aos="fade-up" key={value.id}>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="leadership">
        <SectionTitle eyebrow="Meet the Team" title="Our Leadership" />
        {leaders.length > 0 ? (
          <div className="leaders-grid">
            {leaders.map((leader) => (
              <LeaderCard
                key={leader.id}
                name={leader.name}
                title={leader.title}
                bio={leader.bio}
                image={leader.image}
              />
            ))}
          </div>
        ) : (
          <p className="story-text" data-aos="fade-up">
            Leadership team details coming soon.
          </p>
        )}
      </section>
    </div>
  )
}

export default About
