import { marquee } from '../data/content.js'
import './Marquee.css'

/* Scrolling ticker of everything taught. Duplicated once so the loop is seamless. */
export default function Marquee() {
  const items = [...marquee, ...marquee]
  return (
    <div className="marquee on-ink" aria-label={`We teach: ${marquee.join(', ')}`}>
      <div className="marquee__track" aria-hidden="true">
        {items.map((item, i) => (
          <span key={i} className="marquee__item">
            {item}
            <svg viewBox="0 0 24 24" className="marquee__note">
              <path d="M9 18V5l11-2v13" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
              <circle cx="6" cy="18" r="3" fill="currentColor" />
              <circle cx="17" cy="16" r="3" fill="currentColor" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  )
}
