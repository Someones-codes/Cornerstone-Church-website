import './GalleryGrid.css'

// A responsive photo grid. `images` is a list of { id, src, alt }.
function GalleryGrid({ images }) {
  return (
    <div className="gallery-grid">
      {images.map((image) => (
        <figure className="gallery-item" data-aos="fade-up" key={image.id}>
          <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
        </figure>
      ))}
    </div>
  )
}

export default GalleryGrid
