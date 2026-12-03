import SectionTitle from '../components/SectionTitle/SectionTitle'
import PageHeader from '../components/PageHeader/PageHeader'
import MinistryCard from '../components/MinistryCard/MinistryCard'
import ministries from '../data/ministries'
import usePageMeta from '../hooks/usePageMeta'
import './Ministries.css'

function Ministries() {
  usePageMeta(
    'Ministries',
    'Kids Church, Youth, Campus Connect, Men, Women, Worship, Prayer and Outreach: find your place at Cornerstone Church.',
  )

  return (
    <div>
      <PageHeader title="Our Ministries" />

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
              image={ministry.image}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Ministries
