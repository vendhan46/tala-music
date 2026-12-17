import { Minus, Pause, Play, Plus } from 'lucide-react'
import useMetronome, { tempoName } from '../lib/useMetronome.js'

/* A working metronome in the hero card: a small taste of a first lesson. */
export default function Metronome() {
  const m = useMetronome(96)
  const fill = `${((m.bpm - 40) / (208 - 40)) * 100}%`

  return (
    <div className="metro card" aria-label="Metronome">
      <div className="metro__head">
        <span className="label">Try it · Metronome</span>
        <div className="segmented" role="radiogroup" aria-label="Beats per bar">
          {[3, 4, 6].map((b) => (
            <button key={b} type="button" role="radio" aria-checked={m.beats === b} onClick={() => m.setBeats(b)}>
              {b}/4
            </button>
          ))}
        </div>
      </div>

      <div className="metro__beats" aria-hidden="true">
        {Array.from({ length: m.beats }, (_, i) => (
          <span key={i} className={`metro__beat ${i === 0 ? 'is-accent' : ''} ${m.beat === i ? 'is-on' : ''}`} />
        ))}
      </div>

      <div className="metro__readout">
        <button type="button" className="icon-btn" aria-label="Slower" onClick={() => m.setBpm((b) => Math.max(40, b - 1))}>
          <Minus />
        </button>
        <div className="metro__bpm" aria-live="polite">
          <span className="display">{m.bpm}</span>
          <span className="label">BPM · {tempoName(m.bpm)}</span>
        </div>
        <button type="button" className="icon-btn" aria-label="Faster" onClick={() => m.setBpm((b) => Math.min(208, b + 1))}>
          <Plus />
        </button>
      </div>

      <label className="sr-only" htmlFor="bpm">
        Tempo in beats per minute
      </label>
      <input id="bpm" className="range" type="range" min="40" max="208" value={m.bpm} style={{ '--fill': fill }} onChange={(e) => m.setBpm(Number(e.target.value))} />

      <div className="metro__actions">
        <button type="button" className="btn btn--ink" onClick={m.toggle} aria-pressed={m.playing}>
          {m.playing ? <Pause /> : <Play />}
          {m.playing ? 'Stop' : 'Start'}
        </button>
        <button type="button" className="btn btn--white" onClick={m.tap}>
          Tap tempo
        </button>
      </div>
    </div>
  )
}
