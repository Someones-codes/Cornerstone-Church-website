import SectionTitle from '../components/SectionTitle/SectionTitle'
import PageHeader from '../components/PageHeader/PageHeader'
import BankCard from '../components/BankCard/BankCard'
import givingAccounts from '../data/bankDetails'
import usePageMeta from '../hooks/usePageMeta'
import zapperQr from '../assets/images/give/zapper-qr.png'
import appleIcon from '../assets/images/give/app-apple.png'
import googlePlayIcon from '../assets/images/give/app-google-play.png'
import huaweiIcon from '../assets/images/give/app-huawei.png'
import thankYouImage from '../assets/images/backgrounds/give-thank-you.jpg'
import './Give.css'

// The three app stores Zapper is available on
const storeIcons = [
  { id: 'apple', src: appleIcon, alt: 'Apple App Store' },
  { id: 'google-play', src: googlePlayIcon, alt: 'Google Play Store' },
  { id: 'huawei', src: huaweiIcon, alt: 'Huawei AppGallery' },
]

// Quick-jump buttons: one per bank account, plus the QR code at the end
const jumpLinks = [
  ...givingAccounts.map((account) => ({ id: account.id, label: account.title })),
  { id: 'zapper', label: 'Zapper QR Code' },
]

function Give() {
  usePageMeta(
    'Give',
    'Give your tithes and offerings, or support missions and church projects, by EFT / bank transfer or Zapper QR code.',
  )

  return (
    <div>
      <PageHeader title="Give" />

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
        <SectionTitle
          eyebrow="How to Give"
          title="EFT / Bank Transfer"
          subtitle="Choose where you would like your gift to go."
        />

        <nav className="give-jump" aria-label="Ways to give">
          <span className="give-jump-label">Jump to:</span>
          {jumpLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="bank-grid">
          {givingAccounts.map((account) => (
            <BankCard
              key={account.id}
              id={account.id}
              title={account.title}
              description={account.description}
              details={account.details}
            />
          ))}
        </div>
      </section>

      <section className="zapper-section" id="zapper">
        <SectionTitle eyebrow="Or Give by QR Code" title="Zapper" />
        <figure className="zapper-card" data-aos="fade-up">
          <img
            className="zapper-qr"
            src={zapperQr}
            alt="Zapper QR code for Cornerstone Church. Scan it with the Zapper app to pay."
            width="1380"
            height="1380"
            loading="lazy"
          />
          <figcaption>
            <strong>Zapper QR code</strong>
            <span className="zapper-scan">Scan to pay</span>
            <span className="zapper-apps-label">Get the Zapper app on</span>
            <span className="zapper-apps">
              {storeIcons.map((icon) => (
                <img key={icon.id} src={icon.src} alt={icon.alt} height="32" loading="lazy" />
              ))}
            </span>
          </figcaption>
        </figure>
      </section>

      <section className="thank-you" style={{ backgroundImage: `url(${thankYouImage})` }}>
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
