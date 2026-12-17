import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Award } from 'lucide-react'
import SectionHead from './ui/SectionHead.jsx'
import Poster from './ui/Poster.jsx'
import { families, instruments } from '../data/instruments.js'
import { ageGroups } from '../data/site.js'
import './Instruments.css'

export default function Instruments({ onBook }) {
  const [family, setFamily] = useState('All')
  const [age, setAge] = useState('all')

  const list = useMemo(
    () => instruments.filter((i) => (family === 'All' || i.family === family) && (age === 'all' || i.ages.includes(age))),
    [family, age],
  )

  return (
    <section id="instruments" className="section" aria-labelledby="instruments-title">
      <div className="container">
        <SectionHead
          num="01"
          eyebrow="What we teach"
          id="instruments-title"
          lines={['Eight instruments.', 'One way of teaching.']}
          intro="Every course follows the same idea: play music you love from week one, then add the reading and theory that let you keep growing."
        />

        <div className="inst__filters">
          <div className="chips" role="group" aria-label="Filter by family">
            {families.map((f) => {
              const count = f === 'All' ? instruments.length : instruments.filter((i) => i.family === f).length
              return (
                <button key={f} type="button" className="chip" aria-pressed={family === f} onClick={() => setFamily(f)}>
                  {f} <span className="chip__count">{count}</span>
                </button>
              )
            })}
          </div>
          <div className="segmented" role="radiogroup" aria-label="Filter by age">
            {[{ id: 'all', label: 'All ages' }, ...ageGroups].map((a) => (
              <button key={a.id} type="button" role="radio" aria-checked={age === a.id} onClick={() => setAge(a.id)}>
                {a.label}
              </button>
            ))}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {list.length} instruments
        </p>

        <motion.ul layout className="inst__grid">
          <AnimatePresence mode="popLayout">
            {list.map((inst) => (
              <motion.li
                key={inst.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="inst card card--interactive"
              >
                <div className="inst__art">
                  <Poster poster={inst.poster} title={inst.name} />
                  <span className="tag inst__age">From age {inst.minAge}</span>
                </div>
                <div className="inst__body">
                  <div className="inst__top">
                    <h3 className="h3">{inst.name}</h3>
                    <span className="label muted">{inst.family}</span>
                  </div>
                  <p className="inst__blurb">{inst.blurb}</p>
                  <p className="inst__month">{inst.firstMonth}</p>
                  <div className="inst__foot">
                    <span className="inst__exams">
                      <Award aria-hidden="true" /> {inst.exams}
                    </span>
                    <button type="button" className="link" onClick={() => onBook({ instrument: inst.id })} aria-label={`Book a free ${inst.name} trial`}>
                      Try it free <ArrowRight />
                    </button>
                  </div>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {list.length === 0 && (
          <div className="empty">
            <p className="h3">Nothing matches both filters.</p>
            <button type="button" className="btn btn--white btn--sm" onClick={() => { setFamily('All'); setAge('all') }}>
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
