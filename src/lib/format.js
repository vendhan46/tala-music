/* 5900 → "₹5,900" */
export function formatINR(amount) {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`
}

export function pad(n) {
  return String(n).padStart(2, '0')
}

/* 17.5 → "5:30 pm" */
export function hourLabel(hour) {
  const h = Math.floor(hour)
  const m = Math.round((hour % 1) * 60)
  const suffix = h >= 12 && h < 24 ? 'pm' : 'am'
  return `${((h + 11) % 12) + 1}${m ? `:${pad(m)}` : ''} ${suffix}`
}

/* "Fri 13 Dec" */
export function shortDate(date) {
  return date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
}

export function longDate(date) {
  return date.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })
}

/* Indian mobile: 10 digits starting 6–9, optional +91 / 0 prefix, spaces allowed. */
export function isIndianMobile(value) {
  return /^(?:\+?91|0)?[6-9]\d{9}$/.test(value.replace(/[\s-]/g, ''))
}

export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
}

/* Stable pseudo-random number in [0, 1) for a seed, so demo data never flickers between renders. */
export function seeded(n) {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

export function dateSeed(date) {
  return date.getFullYear() * 400 + date.getMonth() * 32 + date.getDate()
}

export function bookingCode(prefix = 'TALA') {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let out = ''
  for (let i = 0; i < 5; i++) out += chars[Math.floor(Math.random() * chars.length)]
  return `${prefix}-${out}`
}

export function whatsappLink(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
