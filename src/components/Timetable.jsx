import { useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, User } from 'lucide-react'
import SectionHead from './ui/SectionHead.jsx'
import { timetable } from '../lib/schedule.js'
import { instruments, instrumentById } from '../data/instruments.js'
import { ageGroups, dayShort, dayNames, hours } from '../data/site.js'
import { hourLabel } from '../lib/format.js'
import './Timetable.css'

const openDays = [2, 3, 4, 5, 6, 0].filter((d) => hours[d])

function seatState(c) {
  if (c.left === 0) return { dot: 'dot--off', text: c.format === 'group' ? 'Class full' : 'Booked' }
  if (c.format === 'group' && c.left <= 2) return { dot: 'dot--low', text: `${c.left} seat${c.left > 1 ? 's' : ''} left` }
  return { dot: '', text: c.format === 'group' ? `${c.left} of ${c.capacity} seats` : 'Available' }
}

export default function Timetable({ onBook }) {
  const today = new Date().getDay()
  const [day, setDay] = useState(openDays.includes(today) ? today : openDays[0])
  const [inst, setInst] = useState('all')
  const [age, setAge] = useState('all')
  const tabsRef = useRef([])

  const classes = useMemo(
    () =>
      timetable
        .filter((c) => c.day === day && (inst === 'all' || c.instrument === inst) && (age === 'all' || c.age === age))
        .sort((a, b) => a.hour - b.hour),
    [day, inst, age],
  )

  const countFor = (d) => timetable.filter((c) => c.day === d && (inst === 'all' || c.instrument === inst) && (age === 'all' || c.age === age)).length

  /* Arrow keys move between day tabs, as in any tab list. */
  const onTabKey = (e, i) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + openDays.length) % openDays.length
    setDay(openDays[next])
    tabsRef.current[next]?.focus()
  }

  return (
    <section id="timetable" className="section on-white rule" aria-labelledby="timetable-title">
      <div className="container">
        <SectionHead
          num="03"
          eyebrow="Weekly timetable"
          id="timetable-title"
          lines={['Pick a slot that', 'fits your week.']}
          intro="Classes run after school on weekdays and all day Saturday. Kids early, teens early evening, adults from 7 pm. Mondays we're closed for teacher training."
        />

        <div className="tt__controls">
          <div className="tt__days" role="tablist" aria-label="Day of the week">
            {openDays.map((d, i) => (
              <button
                key={d}
                ref={(el) => (tabsRef.current[i] = el)}
                type="button"
                role="tab"
                id={`tt-tab-${d}`}
                aria-selected={day === d}
                aria-controls="tt-panel"
                tabIndex={day === d ? 0 : -1}
                className="tt__day"
                onClick={() => setDay(d)}
                onKeyDown={(e) => onTabKey(e, i)}
              >
                <span className="tt__day-name">{dayShort[d]}</span>
                <span className="label">{countFor(d)} classes</span>
                {d === today && <span className="tag tag--lemon tt__today">Today</span>}
              </button>
            ))}
          </div>

          <div className="tt__filters">
            <label className="field tt__select">
              <span className="sr-only">Instrument</span>
              <select className="input" value={inst} onChange={(e) => setInst(e.target.value)}>
                <option value="all">All instruments</option>
                {instruments.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.name}
                  </option>
                ))}
              </select>
            </label>
            <div className="segmented" role="radiogroup" aria-label="Age group">
              {[{ id: 'all', label: 'All' }, ...ageGroups].map((a) => (
                <button key={a.id} type="button" role="radio" aria-checked={age === a.id} onClick={() => setAge(a.id)}>
                  {a.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div id="tt-panel" role="tabpanel" aria-labelledby={`tt-tab-${day}`} className="tt__panel">
          <>
            <motion.ul key={`${day}-${inst}-${age}`} className="tt__list" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
              {classes.map((c) => {
                const info = instrumentById(c.instrument)
                const seat = seatState(c)
                return (
                  <li key={c.id} className={`tt__row ${c.left === 0 ? 'is-full' : ''}`}>
                    <span className="tt__time">
                      <span className="display">{hourLabel(c.hour)}</span>
                      <span className="label muted">
                        <Clock aria-hidden="true" /> {c.minutes} min
                      </span>
                    </span>
                    <span className="tt__swatch" style={{ background: info.poster.bg }} aria-hidden="true" />
                    <span className="tt__what">
                      <strong>{info.name}</strong>
                      <span className="tt__meta">
                        <span className="tag">{ageGroups.find((a) => a.id === c.age).label}</span>
                        <span className={`tag ${c.format === 'group' ? 'tag--mint' : 'tag--bubble'}`}>{c.format === 'group' ? 'Group' : '1:1'}</span>
                        <span className="tt__teacher">
                          <User aria-hidden="true" /> {c.teacher} · {c.room}
                        </span>
                      </span>
                    </span>
                    <span className="tt__seats">
                      <span className={`dot ${seat.dot}`} aria-hidden="true" />
                      {seat.text}
                    </span>
                    <button
                      type="button"
                      className="btn btn--sm btn--white"
                      disabled={c.left === 0}
                      onClick={() => onBook({ instrument: c.instrument, age: c.age, weekday: c.day })}
                      aria-label={`Book a free ${info.name} trial on ${dayNames[c.day]}`}
                    >
                      {c.left === 0 ? 'Full' : 'Book trial'}
                    </button>
                  </li>
                )
              })}
            </motion.ul>
          </>
          {classes.length === 0 && (
            <div className="empty">
              <p className="h3">No {inst !== 'all' ? instrumentById(inst).name.toLowerCase() : ''} classes on {dayNames[day]} for this age.</p>
              <p className="muted">Try another day, or book a one-to-one trial at a time that suits you.</p>
              <button type="button" className="btn btn--sm" onClick={() => onBook({ instrument: inst !== 'all' ? inst : undefined })}>
                Book a trial
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
