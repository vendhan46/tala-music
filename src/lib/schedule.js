import { hours } from '../data/site.js'
import { instruments } from '../data/instruments.js'
import { teachers } from '../data/teachers.js'
import { dateSeed, seeded } from './format.js'

const GROUP_SIZE = 6

/* Which age group a class at this hour is for: kids after school, teens early evening, adults late. */
function ageFor(day, hour, i) {
  if (day === 0 || day === 6) return ['kids', 'teens', 'adults'][Math.floor(seeded(day * 31 + hour * 7 + i) * 3)]
  if (hour < 17) return 'kids'
  if (hour < 19) return i % 2 ? 'teens' : 'kids'
  return 'adults'
}

/*
  The weekly timetable: every open hour runs up to three classes in different rooms.
  Built once from a stable seed so it reads like a printed schedule.
*/
export const timetable = (() => {
  const list = []
  for (const [dayKey, window] of Object.entries(hours)) {
    if (!window) continue
    const day = Number(dayKey)
    for (let hour = window[0]; hour < window[1]; hour++) {
      const rooms = 2 + Math.round(seeded(day * 13 + hour))
      const used = new Set()
      for (let i = 0; i < rooms; i++) {
        const age = ageFor(day, hour, i)
        const pool = instruments.filter((inst) => inst.ages.includes(age) && !used.has(inst.id))
        if (!pool.length) continue
        const inst = pool[Math.floor(seeded(day * 101 + hour * 17 + i * 5) * pool.length)]
        used.add(inst.id)
        const format = inst.formats.length === 1 ? inst.formats[0] : seeded(day + hour * 3 + i) > 0.45 ? 'group' : 'solo'
        const teacher = teachers.find((t) => t.instruments.includes(inst.id))
        const taken = format === 'group' ? Math.floor(seeded(day * 7 + hour * 11 + i) * (GROUP_SIZE + 1)) : seeded(day * 5 + hour + i) > 0.6 ? 1 : 0
        const capacity = format === 'group' ? GROUP_SIZE : 1
        list.push({
          id: `${day}-${hour}-${i}`,
          day,
          hour,
          minutes: format === 'group' ? 60 : 45,
          instrument: inst.id,
          age,
          format,
          teacher: teacher?.name ?? 'TALA faculty',
          room: `Room ${i + 1}`,
          capacity,
          left: capacity - taken,
        })
      }
    }
  }
  return list
})()

/* The next `count` calendar days from today, with closed days flagged. */
export function upcomingDays(count = 14, from = new Date()) {
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i)
    return { date, closed: !hours[date.getDay()], offset: i, key: date.toISOString().slice(0, 10) }
  })
}

/*
  Trial lesson slots (30 minutes) for an instrument on a date: any hour a teacher
  for that instrument is in, with a stable share already taken.
*/
export function trialSlots(date, instrumentId, now = new Date()) {
  const window = hours[date.getDay()]
  if (!window) return []
  const isToday = date.toDateString() === now.toDateString()
  const nowH = now.getHours() + now.getMinutes() / 60
  const slots = []
  for (let h = window[0]; h < window[1]; h += 0.5) {
    const r = seeded(dateSeed(date) + h * 19 + instrumentId.length * 7)
    const past = isToday && h <= nowH + 1
    slots.push({ hour: h, available: !past && r > 0.38, past, last: r > 0.38 && r < 0.5 })
  }
  return slots
}
