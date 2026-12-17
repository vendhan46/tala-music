import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react'
import SectionHead from './ui/SectionHead.jsx'
import { dayNames, hours, recitals, site } from '../data/site.js'
import { deskStatus } from '../lib/hours.js'
import { hourLabel, longDate, whatsappLink } from '../lib/format.js'
import './Visit.css'

const order = [1, 2, 3, 4, 5, 6, 0]

export default function Visit({ onBook }) {
  const status = deskStatus()
  const today = new Date().getDay()
  const now = new Date()
  const upcoming = recitals.filter((r) => new Date(r.date) > now)

  return (
    <section id="visit" className="section on-white rule" aria-labelledby="visit-title">
      <div className="container">
        <SectionHead num="08" eyebrow="Visit" id="visit-title" lines={['Come by, say hi,', 'hit a drum.']} intro="Drop in during opening hours for a tour of the rooms. No appointment needed. Free parking in the lane after 6 pm." />

        <div className="visit">
          <div className="visit__map card" aria-hidden="true">
            <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
              <rect width="400" height="300" fill="var(--cobalt-soft)" />
              <path d="M-10 210 C 90 190, 160 240, 410 170" stroke="var(--white)" strokeWidth="26" fill="none" />
              <path d="M120 -10 L 170 310" stroke="var(--white)" strokeWidth="18" fill="none" />
              <path d="M270 -10 C 250 100, 300 200, 280 310" stroke="var(--white)" strokeWidth="14" fill="none" />
              <circle cx="320" cy="70" r="40" fill="var(--mint)" stroke="var(--ink)" strokeWidth="2" />
              <rect x="30" y="40" width="70" height="50" rx="8" fill="var(--mint)" stroke="var(--ink)" strokeWidth="2" />
              <g transform="translate(214 120)">
                <circle r="26" fill="var(--lemon)" stroke="var(--ink)" strokeWidth="2.5" />
                <circle r="7" fill="var(--ink)" />
              </g>
            </svg>
            <span className="tag tag--ink visit__pin">TALA · Lane 6</span>
          </div>

          <div className="visit__info card">
            <div className="visit__status">
              <span className={`dot ${status.open ? 'dot--live' : 'dot--off'}`} aria-hidden="true" />
              <strong>{status.label}</strong>
              <span className="muted">{status.detail}</span>
            </div>
            <address className="visit__address">
              <MapPin aria-hidden="true" />
              <span>
                {site.address[0]}
                <br />
                {site.address[1]}
              </span>
            </address>
            <table className="visit__hours">
              <caption className="sr-only">Opening hours</caption>
              <tbody>
                {order.map((d) => (
                  <tr key={d} className={d === today ? 'is-today' : ''}>
                    <th scope="row">{dayNames[d]}</th>
                    <td>{hours[d] ? `${hourLabel(hours[d][0])} – ${hourLabel(hours[d][1])}` : 'Closed'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="visit__actions">
              <a className="btn btn--sm" href={site.mapsUrl} target="_blank" rel="noreferrer">
                Directions <ArrowUpRight />
              </a>
              <a className="btn btn--sm btn--white" href={site.phoneHref}>
                <Phone /> Call
              </a>
              <a className="btn btn--sm btn--white" href={whatsappLink(site.whatsapp, 'Hi TALA, I would like to visit the school.')} target="_blank" rel="noreferrer">
                <MessageCircle /> WhatsApp
              </a>
            </div>
          </div>

          <div className="visit__events card">
            <span className="label">Recitals & showcases</span>
            <ul>
              {upcoming.map((r) => (
                <li key={r.date}>
                  <span className="display">{new Date(r.date).getDate()}</span>
                  <span>
                    <strong>{r.title}</strong>
                    <span className="muted">
                      {longDate(new Date(r.date))} · {r.venue}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="muted">Every student gets a spot on stage after their first term. Families welcome, entry free.</p>
            <button type="button" className="btn btn--lemon btn--sm" onClick={() => onBook()}>
              Join before the next one
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
