// ONE place for the church's contact details.
// Change a value here and it updates in the Navbar, Footer, Contact page and Map.
const address = '45 Ridge Road, Scottsville, Pietermaritzburg, South Africa, 3201'

const siteInfo = {
  name: 'Cornerstone Church',
  tagline: 'A dynamic, vibrant family of believers in Pietermaritzburg',
  address,
  phoneDisplay: '068 307 5346',
  phoneLink: 'tel:+27683075346',
  whatsappDisplay: '+27 66 235 8709',
  whatsappLink: 'https://wa.me/27662358709',
  email: 'admin@cornerstoneaog.co.za',
  facebook: 'https://web.facebook.com/cornerstonechurchpmb',
  instagram: 'https://www.instagram.com/cornerstonechurchpmb',
  mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`,
  directionsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
}

export default siteInfo
