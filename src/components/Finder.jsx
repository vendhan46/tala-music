import { useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import SectionHead from './ui/SectionHead.jsx'
import Poster from './ui/Poster.jsx'
import { questions, recommend } from '../lib/finder.js'
import './Finder.css'

/* Four quick questions, then the three best-matching instruments. */
export default function Finder({ onBook }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const done = step >= questions.length
  const results = useMemo(() => (done ? recommend(answers).slice(0, 3) : []), [done, answers])
  const q = questions[step]

  /* Moves are locked while a question animates out, so a fast double click can't skip one. */
  const busy = useRef(false)
  const go = (to) => {
    if (busy.current) return
    busy.current = true
    setStep(to)
    window.setTimeout(() => (busy.current = false), 450)
  }

  const choose = (optionId) => {
    if (busy.current) return
    const index = step
    setAnswers((a) => ({ ...a, [q.id]: optionId }))
    busy.current = true
    window.setTimeout(() => {
      busy.current = false
      go(index + 1)
    }, 160)
  }

  const reset = () => {
    setAnswers({})
    busy.current = false
    go(0)
  }

  const age = answers.who

  return (
    <section id="finder" className="section on-cobalt" aria-labelledby="finder-title">
      <div className="container">
        <SectionHead
          num="02"
          eyebrow="Instrument finder"
          id="finder-title"
          lines={['Not sure where', <>to <span className="mark">start?</span></>]}
          intro="Answer four questions and we'll suggest the instruments that fit how you listen and how you like to learn. It takes under a minute."
        />

        <div className="finder card">
          <div className="finder__progress" aria-hidden="true">
            {questions.map((qq, i) => (
              <span key={qq.id} className={i < step ? 'is-done' : i === step ? 'is-current' : ''} />
            ))}
          </div>

          <>
            {!done ? (
              <motion.div
                key={q.id}
                className="finder__q"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <fieldset>
                <legend>
                  <span className="label muted">
                    Question {step + 1} of {questions.length}
                  </span>
                  <span className="h3 finder__title">{q.title}</span>
                </legend>
                <div className="finder__options">
                  {q.options.map((o, i) => (
                    <button key={o.id} type="button" className="finder__option" aria-pressed={answers[q.id] === o.id} onClick={() => choose(o.id)}>
                      <span className="finder__key label">{String.fromCharCode(65 + i)}</span>
                      {o.label}
                    </button>
                  ))}
                </div>
                </fieldset>
                {step > 0 && (
                  <button type="button" className="link finder__back" onClick={() => go(step - 1)}>
                    <ArrowLeft /> Back
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div key="results" className="finder__results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                <div className="finder__results-head">
                  <div>
                    <span className="label muted">Your matches</span>
                    <p className="h3" aria-live="polite">
                      Start with {results[0]?.inst.name}.
                    </p>
                  </div>
                  <button type="button" className="btn btn--white btn--sm" onClick={reset}>
                    <RotateCcw /> Start over
                  </button>
                </div>
                <ol className="finder__list">
                  {results.map(({ inst, match }, i) => (
                    <li key={inst.id} className={`finder__match ${i === 0 ? 'is-top' : ''}`}>
                      <div className="finder__poster">
                        <Poster poster={inst.poster} title={inst.name} />
                      </div>
                      <div className="finder__match-body">
                        <div className="finder__match-top">
                          <span className="h3">{inst.name}</span>
                          <span className="tag tag--lemon">{match}% match</span>
                        </div>
                        <div className="finder__meter" aria-hidden="true">
                          <span style={{ width: `${match}%` }} />
                        </div>
                        <p className="muted">{inst.blurb}</p>
                        <button type="button" className={`btn btn--sm ${i === 0 ? '' : 'btn--white'}`} onClick={() => onBook({ instrument: inst.id, age })}>
                          Book a {inst.name.toLowerCase()} trial <ArrowRight />
                        </button>
                      </div>
                    </li>
                  ))}
                </ol>
              </motion.div>
            )}
          </>
        </div>
      </div>
    </section>
  )
}
