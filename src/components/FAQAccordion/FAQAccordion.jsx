import { useState } from 'react'
import './FAQAccordion.css'

function FAQAccordion({ faqs }) {
  const [openId, setOpenId] = useState(null)

  function toggleFAQ(id) {
    if (openId === id) {
      setOpenId(null)
    } else {
      setOpenId(id)
    }
  }

  return (
    <div className="faq-accordion">
      {faqs.map((faq) => (
        <div className="faq-item" key={faq.id}>
          <button
            className="faq-question"
            onClick={() => toggleFAQ(faq.id)}
            aria-expanded={openId === faq.id}
          >
            <span>{faq.question}</span>
            <span className={openId === faq.id ? 'faq-icon open' : 'faq-icon'}>+</span>
          </button>
          <div className={openId === faq.id ? 'faq-answer open' : 'faq-answer'}>
            <p>{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default FAQAccordion