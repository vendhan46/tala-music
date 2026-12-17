import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CalendarPlus, Check, MessageCircle, X } from 'lucide-react'
import Poster from './ui/Poster.jsx'
import useDialog from '../lib/useDialog.js'
import { instruments, instrumentById } from '../data/instruments.js'
import { ageGroups, dayShort, site } from '../data/site.js'
import { trialSlots, upcomingDays } from '../lib/schedule.js'
import { bookingCode, hourLabel, isEmail, isIndianMobile, longDate, whatsappLink } from '../lib/format.js'
import { downloadIcs } from '../lib/calendar.js'
import './BookingDrawer.css'

const STEPS = ['Lesson', 'Time', 'Details']

const blank = { instrument: null, age: null, student: '', date: null, hour: null, name: '', phone: '', email: '', note: '' }

/* Free trial booking: instrument and student, a 30-minute slot, contact details, then a confirmation. */
export default function BookingDrawer({ prefill, onClose, onBooked }) {
  const open = prefill !== null
  const { panelRef, initialFocusRef } = useDialog(open, onClose)
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(blank)
  const [errors, setErrors] = useState({})
  const [code, setCode] = useState(null)
  const days = useMemo(() => upcomingDays(14), [open])

  /* Every time the drawer opens, start fresh with whatever the page passed in. */
  useEffect(() => {
    if (!open) return
    const firstDay = prefill.weekday !== undefined ? days.find((d) => !d.closed && d.date.getDay() === prefill.weekday) : null
    setForm({ ...blank, instrument: prefill.instrument ?? null, age: prefill.age ?? null, date: firstDay?.key ?? null })
    setStep(0)
    setErrors({})
    setCode(null)
  }, [open])

  const set = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const inst = form.instrument ? instrumentById(form.instrument) : null
  const day = days.find((d) => d.key === form.date)
  const slots = day && inst ? trialSlots(day.date, inst.id) : []
  const isKid = form.age === 'kids'

  const validate = () => {
    const e = {}
    if (step === 0) {
      if (!form.instrument) e.instrument = 'Pick an instrument to try.'
      if (!form.age) e.age = 'Choose an age group.'
      if (form.instrument && form.age && !instrumentById(form.instrument).ages.includes(form.age)) e.age = `${instrumentById(form.instrument).name} starts at age ${instrumentById(form.instrument).minAge}.`
      if (!form.student.trim()) e.student = "Tell us the student's first name."
    }
    if (step === 1) {
      if (!form.date) e.date = 'Choose a day.'
      else if (form.hour === null) e.hour = 'Choose a time.'
    }
    if (step === 2) {
      if (!form.name.trim()) e.name = 'Please add your name.'
      if (!isIndianMobile(form.phone)) e.phone = 'Enter a 10-digit Indian mobile number.'
      if (form.email && !isEmail(form.email)) e.email = 'That email address looks incomplete.'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => {
    if (!validate()) return
    if (step < 2) return setStep(step + 1)
    const c = bookingCode()
    setCode(c)
    setStep(3)
    onBooked?.(`Trial booked · ${c}`)
  }

  const start = day && form.hour !== null ? new Date(day.date.getFullYear(), day.date.getMonth(), day.date.getDate(), Math.floor(form.hour), (form.hour % 1) * 60) : null
  const summary = inst && start ? `${inst.name} trial for ${form.student || 'you'}, ${longDate(start)} at ${hourLabel(form.hour)}` : ''

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="drawer-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="drawer-scrim" onClick={onClose} aria-hidden="true" />
          <motion.aside
            ref={panelRef}
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="drawer__head">
              <div>
                <span className="label muted">Free · 30 minutes · no card needed</span>
                <h2 id="drawer-title" className="h3">
                  {step === 3 ? "You're booked in." : 'Book a trial lesson'}
                </h2>
              </div>
              <button type="button" className="icon-btn" aria-label="Close booking" onClick={onClose} ref={initialFocusRef}>
                <X />
              </button>
            </header>

            {step < 3 && (
              <ol className="drawer__steps" aria-label="Progress">
                {STEPS.map((s, i) => (
                  <li key={s} className={i < step ? 'is-done' : i === step ? 'is-current' : ''} aria-current={i === step ? 'step' : undefined}>
                    <span className="drawer__step-num">{i < step ? <Check /> : i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            )}

            <div className="drawer__body">
              <>
                <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }} className="drawer__pane">
                  {step === 0 && (
                    <>
                      <fieldset className="field">
                        <legend className="field__label">Instrument</legend>
                        <div className="drawer__inst">
                          {instruments.map((i) => (
                            <button key={i.id} type="button" className="drawer__inst-btn" aria-pressed={form.instrument === i.id} onClick={() => set('instrument', i.id)}>
                              <span className="drawer__inst-art">
                                <Poster poster={i.poster} title={i.name} />
                              </span>
                              {i.name}
                            </button>
                          ))}
                        </div>
                        {errors.instrument && <span className="field__error">{errors.instrument}</span>}
                      </fieldset>

                      <fieldset className="field">
                        <legend className="field__label">Who's learning?</legend>
                        <div className="chips" role="radiogroup">
                          {ageGroups.map((a) => {
                            const unavailable = inst && !inst.ages.includes(a.id)
                            return (
                              <button key={a.id} type="button" role="radio" className="chip" aria-checked={form.age === a.id} disabled={unavailable} onClick={() => set('age', a.id)}>
                                {a.label} <span className="chip__count">{a.range}</span>
                              </button>
                            )
                          })}
                        </div>
                        {errors.age && <span className="field__error">{errors.age}</span>}
                      </fieldset>

                      <label className="field">
                        <span className="field__label">Student's first name</span>
                        <input className="input" value={form.student} onChange={(e) => set('student', e.target.value)} aria-invalid={!!errors.student} autoComplete="off" />
                        {errors.student && <span className="field__error">{errors.student}</span>}
                      </label>
                    </>
                  )}

                  {step === 1 && (
                    <>
                      <fieldset className="field">
                        <legend className="field__label">Day</legend>
                        <div className="drawer__days">
                          {days.map((d) => (
                            <button key={d.key} type="button" className="drawer__day" disabled={d.closed} aria-pressed={form.date === d.key} onClick={() => { set('date', d.key); set('hour', null) }} aria-label={`${longDate(d.date)}${d.closed ? ', closed' : ''}`}>
                              <span className="label">{d.offset === 0 ? 'Today' : dayShort[d.date.getDay()]}</span>
                              <span className="display">{d.date.getDate()}</span>
                            </button>
                          ))}
                        </div>
                        {errors.date && <span className="field__error">{errors.date}</span>}
                      </fieldset>

                      {day && (
                        <fieldset className="field">
                          <legend className="field__label">
                            {inst.name} times on {longDate(day.date)}
                          </legend>
                          <div className="drawer__slots">
                            {slots.map((s) => (
                              <button key={s.hour} type="button" className="chip drawer__slot" disabled={!s.available} aria-pressed={form.hour === s.hour} onClick={() => set('hour', s.hour)}>
                                {hourLabel(s.hour)}
                                {s.available && s.last && <span className="dot dot--low" aria-label="last spot" />}
                              </button>
                            ))}
                          </div>
                          {slots.every((s) => !s.available) && <p className="field__hint">No times left this day. Try the next one.</p>}
                          {errors.hour && <span className="field__error">{errors.hour}</span>}
                          <p className="field__hint">
                            <span className="dot dot--low" style={{ display: 'inline-block', marginRight: 6 }} aria-hidden="true" />
                            Last spot with this teacher
                          </p>
                        </fieldset>
                      )}
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <div className="drawer__recap card">
                        <span className="drawer__recap-art">
                          <Poster poster={inst.poster} title={inst.name} />
                        </span>
                        <span>
                          <strong>{inst.name} trial</strong>
                          <span className="muted">
                            {form.student} · {longDate(start)} · {hourLabel(form.hour)}
                          </span>
                        </span>
                        <button type="button" className="link" onClick={() => setStep(1)}>
                          Change
                        </button>
                      </div>
                      <label className="field">
                        <span className="field__label">{isKid ? "Parent's name" : 'Your name'}</span>
                        <input className="input" value={form.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!!errors.name} autoComplete="name" />
                        {errors.name && <span className="field__error">{errors.name}</span>}
                      </label>
                      <label className="field">
                        <span className="field__label">Mobile</span>
                        <input className="input" type="tel" inputMode="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} aria-invalid={!!errors.phone} autoComplete="tel" placeholder="98xxx xxxxx" />
                        <span className="field__hint">We'll send the confirmation on WhatsApp.</span>
                        {errors.phone && <span className="field__error">{errors.phone}</span>}
                      </label>
                      <label className="field">
                        <span className="field__label">
                          Email <span className="muted">(optional)</span>
                        </span>
                        <input className="input" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} aria-invalid={!!errors.email} autoComplete="email" />
                        {errors.email && <span className="field__error">{errors.email}</span>}
                      </label>
                      <label className="field">
                        <span className="field__label">
                          Anything we should know? <span className="muted">(optional)</span>
                        </span>
                        <textarea className="input" value={form.note} onChange={(e) => set('note', e.target.value)} placeholder="Played a little before, favourite songs, left-handed…" />
                      </label>
                    </>
                  )}

                  {step === 3 && (
                    <div className="ticket">
                      <div className="ticket__art">
                        <Poster poster={inst.poster} title={inst.name} />
                        <span className="tag tag--lemon ticket__code">{code}</span>
                      </div>
                      <div className="ticket__body">
                        <p className="h3">{inst.name} trial lesson</p>
                        <dl>
                          <div>
                            <dt className="label muted">Student</dt>
                            <dd>{form.student}</dd>
                          </div>
                          <div>
                            <dt className="label muted">When</dt>
                            <dd>
                              {longDate(start)}, {hourLabel(form.hour)}
                            </dd>
                          </div>
                          <div>
                            <dt className="label muted">Where</dt>
                            <dd>{site.address.join(', ')}</dd>
                          </div>
                        </dl>
                        <p className="muted">Arrive 10 minutes early. Bring nothing but curiosity; we have the instruments.</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              </>
            </div>

            <footer className="drawer__foot">
              {step < 3 ? (
                <>
                  {step > 0 ? (
                    <button type="button" className="btn btn--white" onClick={() => setStep(step - 1)}>
                      <ArrowLeft /> Back
                    </button>
                  ) : (
                    <span />
                  )}
                  <button type="button" className="btn" onClick={next}>
                    {step === 2 ? 'Confirm booking' : 'Continue'} <ArrowRight />
                  </button>
                </>
              ) : (
                <>
                  <button type="button" className="btn btn--white" onClick={() => downloadIcs({ title: `TALA: ${inst.name} trial lesson`, start, minutes: 30, location: site.address.join(', '), description: `Booking ${code}. ${summary}.` })}>
                    <CalendarPlus /> Add to calendar
                  </button>
                  <a className="btn" href={whatsappLink(site.whatsapp, `Hi TALA, I've booked ${summary} (${code}).`)} target="_blank" rel="noreferrer">
                    <MessageCircle /> Send on WhatsApp
                  </a>
                </>
              )}
            </footer>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
