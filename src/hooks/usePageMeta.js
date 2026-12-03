import { useEffect } from 'react'
import siteInfo from '../data/siteInfo'

// Sets the browser tab title and the SEO description for the current page.
// Usage inside a page:  usePageMeta('About', 'Who we are...')
// Pass '' as the title for the home page.
function setContent(selector, value) {
  const element = document.querySelector(selector)
  if (element && value) {
    element.setAttribute('content', value)
  }
}

function usePageMeta(title, description) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${siteInfo.name}`
      : `${siteInfo.name} | Scottsville, Pietermaritzburg`

    document.title = fullTitle
    setContent('meta[name="description"]', description)
    setContent('meta[property="og:title"]', fullTitle)
    setContent('meta[property="og:description"]', description)
  }, [title, description])
}

export default usePageMeta
