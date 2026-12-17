import { Phone } from 'lucide-react'
import { site } from '../data/site.js'
import './MobileBar.css'

/* Sticky action bar on phones: call, or book the free trial. */
export default function MobileBar({ onBook }) {
  return (
    <div className="mobile-bar">
      <a className="btn btn--white" href={site.phoneHref} aria-label="Call TALA">
        <Phone />
      </a>
      <button type="button" className="btn btn--block" onClick={() => onBook()}>
        Book a free trial
      </button>
    </div>
  )
}
