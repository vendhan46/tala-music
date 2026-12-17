import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import SectionHead from './ui/SectionHead.jsx'
import { billing, formats, lengths, quote } from '../lib/fees.js'
import { formatINR } from '../lib/format.js'
import './Fees.css'

/* Fee calculator: lesson format, length and billing period give a live price. */
export default function Fees({ onBook }) {
  const [format, setFormat] = useState('solo')
  const [minutes, setMinutes] = useState(45)
  const [plan, setPlan] = useState('month')

  const current = formats.find((f) => f.id === format)
  const q = quote(format, minutes, plan)
  const fixedLength = format !== 'solo'

  return (
    <section id="fees" className="section on-ink" aria-labelledby="fees-title">
      <div className="container">
        <SectionHead
          num="05"
          eyebrow="Fees"
          id="fees-title"
          lines={['Clear prices.', <>No <span className="mark">joining fee.</span></>]}
          intro="Pay monthly, or by the term and save 10%. Instruments in every room, practice materials and recital places are all included."
        />

        <div className="fees">
          <div className="fees__formats" role="radiogroup" aria-label="Lesson format">
            {formats.map((f) => {
              const from = quote(f.id, f.id === 'solo' ? 30 : 60, 'month').perLesson
              return (
                <button key={f.id} type="button" role="radio" aria-checked={format === f.id} className="fees__format card" onClick={() => setFormat(f.id)}>
                  <span className="fees__radio" aria-hidden="true" />
                  <span className="h3">{f.label}</span>
                  <span className="muted">{f.detail}</span>
                  <span className="label">From {formatINR(from)} / lesson</span>
                </button>
              )
            })}
          </div>

          <div className="fees__calc card">
            <div className="fees__row">
              <span className="field__label" id="len-label">
                Lesson length
              </span>
              <div className="segmented" role="radiogroup" aria-labelledby="len-label">
                {lengths.map((m) => (
                  <button key={m} type="button" role="radio" aria-checked={(fixedLength ? 60 : minutes) === m} disabled={fixedLength && m !== 60} onClick={() => setMinutes(m)}>
                    {m} min
                  </button>
                ))}
              </div>
            </div>
            {fixedLength && <p className="field__hint">Group and band sessions are always 60 minutes.</p>}

            <div className="fees__row">
              <span className="field__label" id="bill-label">
                Billing
              </span>
              <div className="segmented" role="radiogroup" aria-labelledby="bill-label">
                {billing.map((b) => (
                  <button key={b.id} type="button" role="radio" aria-checked={plan === b.id} onClick={() => setPlan(b.id)}>
                    {b.label}
                    {b.discount > 0 && ' −10%'}
                  </button>
                ))}
              </div>
            </div>

            <div className="fees__price" aria-live="polite">
              <AnimatePresence mode="popLayout">
                <motion.span key={q.total} className="display fees__total" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -24, opacity: 0 }} transition={{ duration: 0.25 }}>
                  {formatINR(q.total)}
                </motion.span>
              </AnimatePresence>
              <span className="muted">
                for {q.lessons} lessons · {formatINR(q.perLesson)} each
                {q.saving > 0 && <strong className="fees__save"> · you save {formatINR(q.saving)}</strong>}
              </span>
            </div>

            <ul className="fees__perks">
              {current.perks.map((p) => (
                <li key={p}>
                  <Check aria-hidden="true" /> {p}
                </li>
              ))}
              <li>
                <Check aria-hidden="true" /> Free make-up lesson with 24 h notice
              </li>
            </ul>

            <button type="button" className="btn btn--block" onClick={() => onBook({ format })}>
              Start with a free trial <ArrowRight />
            </button>
          </div>
        </div>
        <p className="fees__note label">Prices include GST. Sibling discount: 10% off the second child.</p>
      </div>
    </section>
  )
}
