import SectionTitle from '../components/SectionTitle/SectionTitle'
import MinistryCard from '../components/MinistryCard/MinistryCard'
import ministries from '../data/ministries'
import './Ministries.css'

function Ministries() {
  return (
    <div>
      <section className="page-header">
        <div data-aos="fade-up">
          <h1>Our Ministries</h1>
        </div>
      </section>

      <section className="ministries-section">
        <SectionTitle
          eyebrow="Get Involved"
          title="Find Your Place"
          subtitle="Whatever your age or season of life, there's a place for you to grow, serve, and belong."
        />
        <div className="ministries-grid">
          {ministries.map((ministry) => (
            <MinistryCard
              key={ministry.id}
              title={ministry.title}
              description={ministry.description}
              meetingTime={ministry.meetingTime}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Ministries