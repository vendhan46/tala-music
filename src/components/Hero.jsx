import { motion } from 'framer-motion'
import { ArrowRight, CalendarDays } from 'lucide-react'
import Metronome from './Metronome.jsx'
import CountUp from './ui/CountUp.jsx'
import { recitals, stats } from '../data/site.js'
import { shortDate } from '../lib/format.js'
import './Hero.css'

const EASE = [0.22, 1, 0.36, 1]

function nextRecital(now = new Date()) {
  const next = recitals.map((r) => ({ ...r, at: new Date(r.date) })).find((r) => r.at > now)
  if (!next) return null
  return { ...next, days: Math.ceil((next.at - now) / 86400000) }
}

export default function Hero({ onBook }) {
  const recital = nextRecital()
  const words = [
    ['Find', 'your'],
    ['rhythm.', null],
  ]

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <motion.p className="hero__kicker" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            <span className="tag tag--lemon">Koregaon Park, Pune</span>
            <span className="tag">Ages 5 to 75</span>
          </motion.p>

          <h1 id="hero-title" className="display hero__title">
            {words.map((line, li) => (
              <span key={li} className="line-mask">
                <motion.span className="line-mask__inner" initial={{ y: '105%' }} animate={{ y: '0%' }} transition={{ duration: 0.9, ease: EASE, delay: 0.1 + li * 0.1 }}>
                  {line[0]} {line[1] && <span className="hero__outline">{line[1]}</span>}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p className="lead hero__lead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.45 }}>
            Piano, guitar, drums, voice, violin, tabla, ukulele and music production, taught by working musicians.
            Your first lesson is free, and you'll play something real in it.
          </motion.p>

          <motion.div className="hero__actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55, ease: EASE }}>
            <button type="button" className="btn" onClick={() => onBook()}>
              Book a free trial <ArrowRight />
            </button>
            <a href="#finder" className="btn btn--white">
              Which instrument suits me?
            </a>
          </motion.div>

          <dl className="hero__stats">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="display">
                  <CountUp value={s.value} suffix={s.suffix} />
                </dd>
                <dd className="label muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <motion.div className="hero__side" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3, ease: EASE }}>
          <div className="hero__record" aria-hidden="true">
            <div className="hero__vinyl" />
          </div>
          <Metronome />
          {recital && (
            <a href="#visit" className="hero__recital card card--interactive">
              <CalendarDays />
              <span>
                <span className="label">Next recital · {shortDate(recital.at)}</span>
                <strong>{recital.title}</strong>
              </span>
              <span className="hero__days">
                <span className="display">{recital.days}</span>
                <span className="label">days</span>
              </span>
            </a>
          )}
        </motion.div>
      </div>
    </section>
  )
}
