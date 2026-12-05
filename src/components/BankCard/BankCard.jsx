import CopyButton from '../CopyButton/CopyButton'
import './BankCard.css'

// One bank account: a title, a short description and a list of label/value rows.
// `details` is a list of { label, value, copyable }.
function BankCard({ id, title, description, details }) {
  return (
    <div className="bank-card" id={id} data-aos="fade-up">
      <h3>{title}</h3>
      {description && <p className="bank-card-description">{description}</p>}

      <dl className="bank-details">
        {details.map((detail) => (
          <div className="bank-row" key={detail.label}>
            <div>
              <dt className="bank-label">{detail.label}</dt>
              <dd className="bank-value">{detail.value}</dd>
            </div>
            {detail.copyable && <CopyButton text={detail.value} label={detail.label} />}
          </div>
        ))}
      </dl>
    </div>
  )
}

export default BankCard
