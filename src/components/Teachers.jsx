import { ArrowUpRight } from 'lucide-react'
import SectionHead from './ui/SectionHead.jsx'
import Reveal from './ui/Reveal.jsx'
import { teachers } from '../data/teachers.js'
import { instrumentById } from '../data/instruments.js'
import './Teachers.css'

function initials(name) {
  return name.split(' ').map((p) => p[0]).join('')
}

export default function Teachers({ onBook }) {
  return (
    <section id="teachers" className="section rule" aria-labelledby="teachers-title">
      <div className="container">
        <SectionHead
          num="04"
          eyebrow="The teachers"
          id="teachers-title"
          lines={['Working musicians,', 'not just tutors.']}
          intro="Everyone who teaches at TALA plays, records or tours. They're trained to teach, observed every term, and they stay: our average teacher has been with us six years."
        />
        <ul className="teachers">
          {teachers.map((t, i) => (
            <Reveal as="li" key={t.id} delay={(i % 4) * 0.06} className="teacher card card--interactive">
              <div className="teacher__badge" style={{ background: t.swatch }} aria-hidden="true">
                <span className="display">{initials(t.name)}</span>
              </div>
              <div className="teacher__body">
                <span className="label muted">{t.role}</span>
                <h3 className="h3">{t.name}</h3>
                <p className="teacher__note">{t.note}</p>
                <div className="teacher__foot">
                  <span className="tag">{t.years} yrs teaching</span>
                  <button type="button" className="link" onClick={() => onBook({ instrument: t.instruments[0] })}>
                    Learn {instrumentById(t.instruments[0]).name.toLowerCase()} <ArrowUpRight />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
          <Reveal as="li" className="teacher teacher--join card" delay={0.18}>
            <span className="label">Hiring</span>
            <p className="h3">Teach with us?</p>
            <p>We're looking for a cello teacher and a Carnatic vocalist for 2027.</p>
            <a className="link" href="mailto:hello@tala-music.example?subject=Teaching%20at%20TALA">
              Send your reel <ArrowUpRight />
            </a>
          </Reveal>
        </ul>
      </div>
    </section>
  )
}
