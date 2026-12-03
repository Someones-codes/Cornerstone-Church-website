import PageHeader from '../components/PageHeader/PageHeader'
import Button from '../components/Button/Button'
import usePageMeta from '../hooks/usePageMeta'
import './NotFound.css'

// Shown for any URL that doesn't match a real page (the "*" route in App.jsx)
function NotFound() {
  usePageMeta('Page Not Found', 'Sorry, we could not find that page.')

  return (
    <div>
      <PageHeader title="Page Not Found" subtitle="Sorry, we couldn't find the page you were looking for." />
      <section className="not-found">
        <Button text="Back to Home" to="/" variant="primary" />
      </section>
    </div>
  )
}

export default NotFound
