import Logo from './ui/Logo.jsx'
import { navLinks } from './Navbar.jsx'
import { site } from '../data/site.js'
import './Footer.css'

export default function Footer({ onBook }) {
  return (
    <footer className="footer on-cobalt">
      <div className="container">
        <div className="footer__cta">
          <p className="display footer__big">
            Your first lesson
            <br />
            is <span className="mark">on us.</span>
          </p>
          <button type="button" className="btn btn--lemon" onClick={() => onBook()}>
            Book a free trial
          </button>
        </div>
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo tone="light" />
            <p>Music lessons for every age in Koregaon Park, Pune. Since 2014.</p>
          </div>
          <nav aria-label="Footer">
            <span className="label">Explore</span>
            <ul>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <span className="label">Contact</span>
            <ul>
              <li>
                <a href={site.phoneHref}>{site.phone}</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>{site.address[1]}</li>
            </ul>
          </div>
          <div>
            <span className="label">Follow</span>
            <ul>
              <li>
                <a href={site.instagram} target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href={site.youtube} target="_blank" rel="noreferrer">
                  YouTube recitals
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="staff footer__staff" aria-hidden="true" />
        <p className="footer__legal label">
          © {new Date().getFullYear()} TALA School of Music · Design sample: the school, people, prices and reviews are fictional.
        </p>
      </div>
    </footer>
  )
}
