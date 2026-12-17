import { instruments } from '../data/instruments.js'

/*
  Instrument finder questions. Each option adds weight to traits; instruments
  score by how much of their trait profile the answers cover.
*/
export const questions = [
  {
    id: 'who',
    title: 'Who is learning?',
    options: [
      { id: 'kids', label: 'A child, 5–12', traits: { kids: 3 }, age: 'kids' },
      { id: 'teens', label: 'A teenager', traits: { teens: 3, band: 1 }, age: 'teens' },
      { id: 'adults', label: 'An adult', traits: { adults: 3 }, age: 'adults' },
    ],
  },
  {
    id: 'draw',
    title: 'What pulls you in when you hear a song?',
    options: [
      { id: 'tune', label: 'The tune I hum later', traits: { melody: 3 } },
      { id: 'beat', label: 'The beat. I tap along', traits: { rhythm: 3, energy: 1 } },
      { id: 'words', label: 'The voice and words', traits: { voice: 3 } },
      { id: 'sound', label: 'The sound and production', traits: { studio: 3, harmony: 1 } },
    ],
  },
  {
    id: 'where',
    title: 'Where do you picture yourself playing?',
    options: [
      { id: 'home', label: 'At home, for myself', traits: { solo: 3, patience: 1 } },
      { id: 'band', label: 'In a band with friends', traits: { band: 3, energy: 1 } },
      { id: 'stage', label: 'On a stage, front and centre', traits: { stage: 3, voice: 1 } },
      { id: 'orchestra', label: 'In an ensemble or concert', traits: { ensemble: 3, structure: 1 } },
    ],
  },
  {
    id: 'pace',
    title: 'How do you like to learn?',
    options: [
      { id: 'quick', label: 'Play real songs fast', traits: { quick: 3 } },
      { id: 'steady', label: 'Build solid foundations', traits: { structure: 3, patience: 2 } },
      { id: 'create', label: 'Make up my own stuff', traits: { harmony: 2, studio: 2 } },
    ],
  },
]

/* Returns instruments sorted by match, with a 0–100 score scaled against the best possible. */
export function recommend(answers) {
  const weights = {}
  let age = null
  for (const q of questions) {
    const option = q.options.find((o) => o.id === answers[q.id])
    if (!option) continue
    if (option.age) age = option.age
    for (const [trait, w] of Object.entries(option.traits)) weights[trait] = (weights[trait] ?? 0) + w
  }
  const scored = instruments
    .filter((inst) => !age || inst.ages.includes(age))
    .map((inst) => {
      const score = Object.entries(inst.traits).reduce((sum, [trait, v]) => sum + v * (weights[trait] ?? 0), 0)
      return { inst, score }
    })
    .sort((a, b) => b.score - a.score)
  const top = scored[0]?.score || 1
  return scored.map(({ inst, score }, i) => ({
    inst,
    match: Math.max(42, Math.round(96 - i * 9 - (1 - score / top) * 30)),
  }))
}
