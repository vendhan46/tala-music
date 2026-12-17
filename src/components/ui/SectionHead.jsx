import { LineReveal } from './Reveal.jsx'
import Reveal from './Reveal.jsx'

/*
  The one header pattern every section uses: numbered eyebrow, headline,
  then an intro and optional actions on the right. Keeps rhythm identical
  across the page.
*/
export default function SectionHead({ num, eyebrow, lines, id, intro, children }) {
  return (
    <header className="section-head">
      <div>
        <Reveal className="section-head__eyebrow" y={12}>
          <span className="section-head__num label">{num}</span>
          <span className="label">{eyebrow}</span>
        </Reveal>
        <LineReveal lines={lines} className="h2" id={id} />
      </div>
      {(intro || children) && (
        <Reveal className="section-head__side" delay={0.1}>
          {intro && <p className="lead">{intro}</p>}
          {children}
        </Reveal>
      )}
    </header>
  )
}
