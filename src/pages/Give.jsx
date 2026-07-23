import SectionTitle from '../components/SectionTitle/SectionTitle'
import './Give.css'

function Give() {
  return (
    <div>
      <section className="page-header">
        <div data-aos="fade-up">
          <h1>Give</h1>
        </div>
      </section>

      <section className="scripture-section">
        <div className="scripture-box" data-aos="fade-up">
          <p className="scripture-text">
            "Each of you should give what you have decided in your heart to
            give, not reluctantly or under compulsion, for God loves a
            cheerful giver."
          </p>
          <p className="scripture-reference">2 Corinthians 9:7</p>
        </div>
      </section>

      <section className="why-give">
        <SectionTitle
          eyebrow="Why We Give"
          title="Giving as an Act of Worship"
          subtitle="Your generosity allows us to continue reaching our community, supporting our ministries, and expanding the work of God's kingdom. Every gift, no matter the size, makes a difference."
        />
      </section>

      <section className="give-details">
        <SectionTitle eyebrow="How to Give" title="EFT / Bank Transfer" />
        <div className="give-grid">
          <div className="bank-details" data-aos="fade-up">
            <div className="bank-row">
              <span className="bank-label">Account Name</span>
              <span className="bank-value">REPLACE WITH REAL ACCOUNT NAME</span>
            </div>
            <div className="bank-row">
              <span className="bank-label">Bank</span>
              <span className="bank-value">REPLACE WITH REAL BANK NAME</span>
            </div>
            <div className="bank-row">
              <span className="bank-label">Account Number</span>
              <span className="bank-value">REPLACE WITH REAL ACCOUNT NUMBER</span>
            </div>
            <div className="bank-row">
              <span className="bank-label">Branch Code</span>
              <span className="bank-value">REPLACE WITH REAL BRANCH CODE</span>
            </div>
            <div className="bank-row">
              <span className="bank-label">Reference</span>
              <span className="bank-value">Your Name + "Offering" or "Tithe"</span>
            </div>
          </div>

          <div className="qr-placeholder" data-aos="fade-up">
            <div className="qr-box">
              <span>QR Code Coming Soon</span>
            </div>
            <p>Scan to give instantly via your banking app</p>
          </div>
        </div>
      </section>

      <section className="thank-you">
        <div data-aos="fade-up">
          <h2>Thank You</h2>
          <p>
            We are deeply grateful for your generosity and faithfulness in
            supporting the work of this ministry.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Give