import { useState, useEffect, useRef } from 'react'
import './GalleryGrid.css'

// A responsive photo grid. `images` is a list of { id, src, alt }.
// Clicking a photo opens it in a full-screen viewer (a "lightbox").
// large = true gives bigger tiles (used on the Gallery page).
function GalleryGrid({ images, large = false }) {
  // Which photo is open? null means the viewer is closed.
  const [activeIndex, setActiveIndex] = useState(null)
  const dialogRef = useRef(null)
  const triggerRef = useRef(null) // the thumbnail that opened the viewer
  const isOpen = activeIndex !== null

  function openViewer(index, event) {
    triggerRef.current = event.currentTarget
    setActiveIndex(index)
  }

  function showNext() {
    setActiveIndex((current) => (current + 1) % images.length)
  }

  function showPrevious() {
    setActiveIndex((current) => (current - 1 + images.length) % images.length)
  }

  // While the viewer is open: keyboard controls, no page scrolling behind it,
  // and focus moves into the viewer (then back to the thumbnail when it closes).
  useEffect(() => {
    if (!isOpen) return

    const dialog = dialogRef.current
    const trigger = triggerRef.current

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setActiveIndex(null)
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((current) => (current + 1) % images.length)
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((current) => (current - 1 + images.length) % images.length)
      } else if (event.key === 'Tab') {
        // Keep Tab inside the viewer so keyboard users don't wander into the page behind it
        const buttons = dialog.querySelectorAll('button')
        const first = buttons[0]
        const last = buttons[buttons.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    dialog.querySelector('.lightbox-close').focus()

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
      if (trigger) trigger.focus()
    }
  }, [isOpen, images.length])

  const activeImage = isOpen ? images[activeIndex] : null

  return (
    <>
      <div className={large ? 'gallery-grid gallery-grid--large' : 'gallery-grid'}>
        {images.map((image, index) => (
          <figure className="gallery-item" data-aos="fade-up" key={image.id}>
            <button
              type="button"
              className="gallery-item-button"
              onClick={(event) => openViewer(index, event)}
              aria-label={`View larger: ${image.alt}`}
            >
              <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
            </button>
          </figure>
        ))}
      </div>

      {activeImage && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          ref={dialogRef}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setActiveIndex(null)}
            aria-label="Close photo viewer"
          >
            &times;
          </button>

          {images.length > 1 && (
            <button
              type="button"
              className="lightbox-arrow lightbox-prev"
              onClick={(event) => {
                event.stopPropagation()
                showPrevious()
              }}
              aria-label="Previous photo"
            >
              &#8249;
            </button>
          )}

          <figure className="lightbox-figure" onClick={(event) => event.stopPropagation()}>
            <img src={activeImage.src} alt={activeImage.alt} />
            <figcaption>
              {activeImage.alt}
              <span className="lightbox-count">
                {activeIndex + 1} / {images.length}
              </span>
            </figcaption>
          </figure>

          {images.length > 1 && (
            <button
              type="button"
              className="lightbox-arrow lightbox-next"
              onClick={(event) => {
                event.stopPropagation()
                showNext()
              }}
              aria-label="Next photo"
            >
              &#8250;
            </button>
          )}
        </div>
      )}
    </>
  )
}

export default GalleryGrid
