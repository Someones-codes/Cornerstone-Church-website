import { faFacebook, faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import siteInfo from './siteInfo'

// Social icons shown in the Footer and on the Contact page.
const socials = [
  { id: 'facebook', label: 'Cornerstone Church on Facebook', href: siteInfo.facebook, icon: faFacebook },
  { id: 'instagram', label: 'Cornerstone Church on Instagram', href: siteInfo.instagram, icon: faInstagram },
  { id: 'whatsapp', label: 'Chat to Cornerstone Church on WhatsApp', href: siteInfo.whatsappLink, icon: faWhatsapp },
]

export default socials
