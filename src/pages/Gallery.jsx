import SectionTitle from '../components/SectionTitle/SectionTitle'
import PageHeader from '../components/PageHeader/PageHeader'
import GalleryGrid from '../components/GalleryGrid/GalleryGrid'
import Button from '../components/Button/Button'
import CallToAction from '../components/CallToAction/CallToAction'
import { galleryImages } from '../data/images'
import siteInfo from '../data/siteInfo'
import usePageMeta from '../hooks/usePageMeta'
import headerImage from '../assets/images/backgrounds/gallery-header.jpg'
import ctaImage from '../assets/images/backgrounds/gallery-cta.jpg'
import './Gallery.css'

function Gallery() {
  usePageMeta(
    'Gallery',
    'Photos from life at Cornerstone Church in Scottsville, Pietermaritzburg: our services, ministries and church family.',
  )

  return (
    <div>
      <PageHeader title="Gallery" subtitle="Life at Cornerstone" image={headerImage} position="center 62%" />

      <section className="gallery-section">
        <SectionTitle
          eyebrow="Our Church Family"
          title="Moments Together"
          subtitle="Tap any photo to see it bigger."
        />

        {galleryImages.length > 0 ? (
          <GalleryGrid images={galleryImages} large />
        ) : (
          <p className="gallery-empty">Photos are coming soon.</p>
        )}

        <div className="section-action">
          <Button text="See More on Facebook" href={siteInfo.facebook} variant="primary" />
        </div>
      </section>

      <CallToAction
        title="Come and Be Part of the Family"
        text="We'd love to meet you this Sunday"
        buttonText="Plan Your Visit"
        buttonTo="/new-here"
        image={ctaImage}
        position="center 30%"
      />
    </div>
  )
}

export default Gallery
