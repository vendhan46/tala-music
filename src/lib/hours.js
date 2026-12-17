import { hours } from '../data/site.js'
import { hourLabel } from './format.js'

/* Whether the front desk is open right now, and when it next opens. */
export function deskStatus(now = new Date()) {
  const today = hours[now.getDay()]
  const h = now.getHours() + now.getMinutes() / 60
  if (today && h >= today[0] && h < today[1]) {
    return { open: true, label: 'Open now', detail: `Until ${hourLabel(today[1])} today` }
  }
  if (today && h < today[0]) {
    return { open: false, label: 'Opens later', detail: `From ${hourLabel(today[0])} today` }
  }
  for (let i = 1; i <= 7; i++) {
    const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)
    const day = hours[next.getDay()]
    if (day) {
      const when = i === 1 ? 'tomorrow' : next.toLocaleDateString('en-IN', { weekday: 'long' })
      return { open: false, label: 'Closed now', detail: `Opens ${hourLabel(day[0])} ${when}` }
    }
  }
  return { open: false, label: 'Closed', detail: '' }
}
