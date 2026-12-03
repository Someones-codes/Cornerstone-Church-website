import { useState } from 'react'
import siteInfo from '../../data/siteInfo'
import './ContactForm.css'

// Turns { name: 'A', email: 'b' } into "name=A&email=b" (the format Netlify Forms expects)
function encode(data) {
  return new URLSearchParams(data).toString()
}

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    'bot-field': '', // honeypot: hidden from people, bots fill it in and get ignored
  })
  // status is one of: 'idle' | 'sending' | 'success' | 'error'
  const [status, setStatus] = useState('idle')

  function handleChange(event) {
    const { name, value } = event.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus('sending')

    // On your own computer there is no Netlify, so we just pretend it worked.
    if (import.meta.env.DEV) {
      console.log('Form submitted (dev mode, not actually sent):', formData)
      setStatus('success')
      return
    }

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'contact', ...formData }),
      })

      if (!response.ok) {
        throw new Error('The form could not be sent')
      }
      setStatus('success')
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="form-success" role="status">
        <h3>Thank You!</h3>
        <p>Your message has been received. We'll get back to you soon.</p>
      </div>
    )
  }

  return (
    <form
      className="contact-form"
      name="contact"
      onSubmit={handleSubmit}
      data-aos="fade-up"
    >
      {/* Honeypot field: real visitors never see it */}
      <p className="visually-hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input
            type="text"
            name="bot-field"
            value={formData['bot-field']}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </p>

      <div className="form-group">
        <label htmlFor="name">Full Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          autoComplete="name"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          autoComplete="email"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="phone">Phone Number</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          autoComplete="tel"
        />
      </div>

      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>
      </div>

      {status === 'error' && (
        <p className="form-error" role="alert">
          Sorry, something went wrong and your message was not sent. Please try again, or email us
          at <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>.
        </p>
      )}

      <button type="submit" className="form-submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  )
}

export default ContactForm
