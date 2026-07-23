import './SectionTitle.css'

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="section-title" data-aos="fade-up">
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  )
}

export default SectionTitle