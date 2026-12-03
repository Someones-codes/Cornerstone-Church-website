import './LeaderCard.css'

// One person on the About page's Leadership section.
// With no photo it shows the person's initials in a coloured circle.
function LeaderCard({ name, title, bio, image }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div className="leader-card" data-aos="fade-up">
      <div className="leader-photo">
        {image ? (
          <img src={image} alt={name} loading="lazy" decoding="async" />
        ) : (
          <span aria-hidden="true">{initials}</span>
        )}
      </div>
      <h3>{name}</h3>
      <p className="leader-title">{title}</p>
      {bio && <p className="leader-bio">{bio}</p>}
    </div>
  )
}

export default LeaderCard
