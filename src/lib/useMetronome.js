import { useCallback, useEffect, useRef, useState } from 'react'

/* Italian tempo names, as a teacher would say them. */
export function tempoName(bpm) {
  if (bpm < 60) return 'Largo'
  if (bpm < 76) return 'Adagio'
  if (bpm < 108) return 'Andante'
  if (bpm < 120) return 'Moderato'
  if (bpm < 156) return 'Allegro'
  if (bpm < 176) return 'Vivace'
  return 'Presto'
}

/*
  A real, sample-accurate metronome using the Web Audio clock. Clicks are
  scheduled a little ahead of time so they stay steady even if the page is busy.
  The audio context is only created after the user presses play.
*/
export default function useMetronome(initialBpm = 96) {
  const [bpm, setBpm] = useState(initialBpm)
  const [beats, setBeats] = useState(4)
  const [playing, setPlaying] = useState(false)
  const [beat, setBeat] = useState(-1)

  const ctxRef = useRef(null)
  const timerRef = useRef(0)
  const nextRef = useRef(0)
  const countRef = useRef(0)
  const bpmRef = useRef(bpm)
  const beatsRef = useRef(beats)
  const tapsRef = useRef([])
  const uiTimers = useRef([])

  bpmRef.current = bpm
  beatsRef.current = beats

  const click = useCallback((time, accent) => {
    const ctx = ctxRef.current
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.frequency.value = accent ? 1560 : 1040
    gain.gain.setValueAtTime(0.0001, time)
    gain.gain.exponentialRampToValueAtTime(accent ? 0.5 : 0.3, time + 0.002)
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.06)
    osc.connect(gain).connect(ctx.destination)
    osc.start(time)
    osc.stop(time + 0.07)
  }, [])

  const stop = useCallback(() => {
    window.clearInterval(timerRef.current)
    uiTimers.current.forEach(window.clearTimeout)
    uiTimers.current = []
    setPlaying(false)
    setBeat(-1)
  }, [])

  const start = useCallback(() => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return
    if (!ctxRef.current) ctxRef.current = new AudioCtx()
    const ctx = ctxRef.current
    ctx.resume()
    countRef.current = 0
    nextRef.current = ctx.currentTime + 0.06
    const schedule = () => {
      while (nextRef.current < ctx.currentTime + 0.12) {
        const n = countRef.current % beatsRef.current
        click(nextRef.current, n === 0)
        const delay = Math.max(0, (nextRef.current - ctx.currentTime) * 1000)
        uiTimers.current.push(window.setTimeout(() => setBeat(n), delay))
        if (uiTimers.current.length > 32) uiTimers.current.splice(0, 16)
        nextRef.current += 60 / bpmRef.current
        countRef.current += 1
      }
    }
    schedule()
    timerRef.current = window.setInterval(schedule, 25)
    setPlaying(true)
  }, [click])

  const toggle = useCallback(() => (playing ? stop() : start()), [playing, start, stop])

  /* Tap tempo: average the gaps of the last few taps. */
  const tap = useCallback(() => {
    const now = performance.now()
    const taps = tapsRef.current.filter((t) => now - t < 2500)
    taps.push(now)
    tapsRef.current = taps.slice(-6)
    if (tapsRef.current.length >= 2) {
      const gaps = tapsRef.current.slice(1).map((t, i) => t - tapsRef.current[i])
      const avg = gaps.reduce((a, b) => a + b, 0) / gaps.length
      setBpm(Math.min(208, Math.max(40, Math.round(60000 / avg))))
    }
  }, [])

  useEffect(() => () => {
    window.clearInterval(timerRef.current)
    uiTimers.current.forEach(window.clearTimeout)
    ctxRef.current?.close()
  }, [])

  return { bpm, setBpm, beats, setBeats, playing, beat, toggle, tap, stop }
}
