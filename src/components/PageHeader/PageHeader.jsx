import './PageHeader.css'

// The banner at the top of every inner page.
// Pass an `image` to turn it into a full photo hero (used on the About page).
function PageHeader({ title, subtitle, image, position }) {
  const style = image
    ? { backgroundImage: `url(${image})`, ...(position && { backgroundPosition: position }) }
    : undefined

  return (
    <section className={image ? 'page-header has-image' : 'page-header'} style={style}>
      <div className="page-header-content" data-aos="fade-up">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  )
}

export default PageHeader
