import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import SectionHead from './ui/SectionHead.jsx'
import { faqs } from '../data/content.js'
import { site } from '../data/site.js'
import { whatsappLink } from '../lib/format.js'
import './Faq.css'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="section rule" aria-labelledby="faq-title">
      <div className="container faq">
        <SectionHead
          num="07"
          eyebrow="Questions"
          id="faq-title"
          lines={['Good to know', 'before you come.']}
          intro="Still wondering about something? Message the front desk and a real person will reply within the hour while we're open."
        >
          <a className="btn btn--white" href={whatsappLink(site.whatsapp, 'Hi TALA, I have a question about lessons.')} target="_blank" rel="noreferrer">
            Ask on WhatsApp
          </a>
        </SectionHead>
        <ul className="faq__list">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <li key={f.q} className={`faq__item card ${isOpen ? 'is-open' : ''}`}>
                <h3>
                  <button type="button" className="faq__q" aria-expanded={isOpen} aria-controls={`faq-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span className="label faq__num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="faq__text">{f.q}</span>
                    <span className="faq__icon" aria-hidden="true">
                      <Plus />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`} initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="faq__a">
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
