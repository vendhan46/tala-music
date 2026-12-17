/* Wordmark: a vinyl record with a lemon label, beside the name. */
export default function Logo({ onClick, tone = 'ink' }) {
  return (
    <a href="#top" className={`logo logo--${tone}`} onClick={onClick} aria-label="TALA School of Music, back to top">
      <svg className="logo__mark" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="19" fill="var(--ink)" stroke="currentColor" strokeWidth="2" />
        <circle cx="20" cy="20" r="13" fill="none" stroke="var(--paper)" strokeOpacity="0.25" />
        <circle cx="20" cy="20" r="9" fill="none" stroke="var(--paper)" strokeOpacity="0.25" />
        <circle cx="20" cy="20" r="5.5" fill="var(--lemon)" />
        <circle cx="20" cy="20" r="1.4" fill="var(--ink)" />
      </svg>
      <span className="logo__text">
        TALA
        <span className="logo__sub">School of Music</span>
      </span>
    </a>
  )
}
