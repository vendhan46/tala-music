/*
  Fee model. Prices are per lesson; a month is four lessons and a term is twelve
  lessons billed together with 10% off.
*/
export const formats = [
  { id: 'group', label: 'Small group', detail: 'Up to 6 students', base: 650, perks: ['Same-level classmates', 'Group recital piece', 'Practice app access'] },
  { id: 'solo', label: 'One-to-one', detail: 'Just you and a teacher', base: 1400, perks: ['Lesson plan built for you', 'Exam preparation', 'Weekly practice video'] },
  { id: 'band', label: 'Band Lab', detail: '4–5 students, one band', base: 900, perks: ['Rehearsal room & gear', 'Play a gig each term', 'Recorded live session'] },
]

export const lengths = [30, 45, 60]

export const billing = [
  { id: 'month', label: 'Monthly', lessons: 4, discount: 0 },
  { id: 'term', label: 'Per term', lessons: 12, discount: 0.1 },
]

/* Group and band prices are for 60 minutes; one-to-one scales with length. */
export function quote(formatId, minutes, billingId) {
  const format = formats.find((f) => f.id === formatId)
  const plan = billing.find((b) => b.id === billingId)
  const perLesson = format.id === 'solo' ? Math.round((format.base * minutes) / 45 / 10) * 10 : format.base
  const gross = perLesson * plan.lessons
  const total = Math.round((gross * (1 - plan.discount)) / 10) * 10
  return {
    perLesson: Math.round(total / plan.lessons),
    total,
    saving: gross - total,
    lessons: plan.lessons,
    perMonth: Math.round(total / (plan.lessons / 4)),
  }
}
