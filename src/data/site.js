/* Fictional business details. Everything here is sample content. */
export const site = {
  name: 'TALA School of Music',
  short: 'TALA',
  tagline: 'Find your rhythm.',
  address: ['Lane 6, North Main Road', 'Koregaon Park, Pune 411001'],
  phone: '+91 20 4860 2210',
  phoneHref: 'tel:+912048602210',
  whatsapp: '919800012345',
  email: 'hello@tala-music.example',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Koregaon+Park+Pune',
  instagram: 'https://instagram.com/',
  youtube: 'https://youtube.com/',
}

/* Opening hours by weekday (0 = Sunday). Monday is closed for teacher training. */
export const hours = {
  0: [10, 14],
  1: null,
  2: [14, 21],
  3: [14, 21],
  4: [14, 21],
  5: [14, 21],
  6: [9, 19],
}

export const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
export const dayShort = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export const stats = [
  { value: 640, suffix: '+', label: 'students this year' },
  { value: 22, suffix: '', label: 'working musicians teaching' },
  { value: 4, suffix: '', label: 'recitals a year' },
]

export const ageGroups = [
  { id: 'kids', label: 'Kids', range: '5–12' },
  { id: 'teens', label: 'Teens', range: '13–17' },
  { id: 'adults', label: 'Adults', range: '18+' },
]

/* Upcoming student showcases. The hero banner counts down to the next one. */
export const recitals = [
  { date: '2027-01-30T17:00:00+05:30', title: 'Winter Sessions', venue: 'The Studio Hall, TALA' },
  { date: '2027-04-24T17:00:00+05:30', title: 'Spring Recital', venue: 'Pune Little Theatre' },
  { date: '2027-08-14T17:00:00+05:30', title: 'Band Night', venue: 'The Courtyard, TALA' },
]
