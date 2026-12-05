import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCopy, faCheck } from '@fortawesome/free-solid-svg-icons'
import './CopyButton.css'

// A small "Copy" button. Clicking it puts `text` on the clipboard
// and shows "Copied" for two seconds. `label` is read out by screen readers.
function CopyButton({ text, label }) {
  const [copied, setCopied] = useState(false)

  // After a copy, switch back to "Copy" after 2 seconds
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch (error) {
      // Clipboard blocked (very old browser): the number is still selectable by hand
      console.error(error)
    }
  }

  return (
    <button
      type="button"
      className={copied ? 'copy-button copied' : 'copy-button'}
      onClick={handleCopy}
      aria-label={`Copy ${label}`}
    >
      <FontAwesomeIcon icon={copied ? faCheck : faCopy} />
      <span>{copied ? 'Copied' : 'Copy'}</span>
    </button>
  )
}

export default CopyButton
