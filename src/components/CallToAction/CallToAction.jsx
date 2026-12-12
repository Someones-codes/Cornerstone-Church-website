import Button from '../Button/Button'
import './CallToAction.css'

// The big coloured band near the bottom of a page.
// With an `image` it becomes a photo background; without one it is solid pink.
function CallToAction({ title, text, buttonText, buttonTo, image, position }) {
  const style = image
    ? { backgroundImage: `url(${image})`, ...(position && { backgroundPosition: position }) }
    : undefined

  return (
    <section className={image ? 'cta has-image' : 'cta'} style={style}>
      <div className="cta-content" data-aos="fade-up">
        <h2>{title}</h2>
        <p>{text}</p>
        <Button text={buttonText} to={buttonTo} variant="outline" />
      </div>
    </section>
  )
}

export default CallToAction
