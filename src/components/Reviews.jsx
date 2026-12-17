import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import SectionHead from './ui/SectionHead.jsx'
import { reviews } from '../data/content.js'
import './Reviews.css'

/* Quote carousel that auto-advances and pauses on hover or keyboard focus. */
export default function Reviews() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const go = (d) => setI((n) => (n + d + reviews.length) % reviews.length)

  useEffect(() => {
    if (paused) return
    const t = window.setInterval(() => go(1), 6500)
    return () => window.clearInterval(t)
  }, [paused])

  const r = reviews[i]

  return (
    <section className="section on-white rule" aria-labelledby="reviews-title">
      <div className="container">
        <SectionHead num="06" eyebrow="Students & parents" id="reviews-title" lines={['Heard in the', 'corridor.']} />
        <div
          className="reviews card"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          aria-roledescription="carousel"
        >
          <Quote className="reviews__icon" aria-hidden="true" />
          <div className="reviews__stage" aria-live={paused ? 'polite' : 'off'}>
            <AnimatePresence mode="wait">
              <motion.figure key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }}>
                <blockquote className="reviews__quote">“{r.quote}”</blockquote>
                <figcaption>
                  <strong>{r.name}</strong>
                  <span className="label muted">{r.detail}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="reviews__nav">
            <div className="reviews__dots">
              {reviews.map((_, n) => (
                <button key={n} type="button" aria-label={`Show review ${n + 1}`} aria-current={n === i} className={n === i ? 'is-on' : ''} onClick={() => setI(n)} />
              ))}
            </div>
            <div className="reviews__arrows">
              <button type="button" className="icon-btn" aria-label="Previous review" onClick={() => go(-1)}>
                <ArrowLeft />
              </button>
              <button type="button" className="icon-btn" aria-label="Next review" onClick={() => go(1)}>
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
