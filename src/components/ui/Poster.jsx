/*
  Generated cover art for each instrument, in the style of a record sleeve.
  No photography: every poster is a few flat shapes in the site palette.
*/
function Art({ kind, fg, accent }) {
  switch (kind) {
    case 'keys':
      return (
        <g>
          {Array.from({ length: 7 }, (_, i) => (
            <rect key={i} x={14 + i * 25} y="110" width="23" height="112" rx="3" fill={fg} stroke="var(--ink)" strokeWidth="2" />
          ))}
          {[0, 1, 3, 4, 5].map((i) => (
            <rect key={i} x={30 + i * 25} y="110" width="15" height="68" rx="2" fill="var(--ink)" />
          ))}
          <circle cx="150" cy="56" r="30" fill={accent} stroke="var(--ink)" strokeWidth="2" />
        </g>
      )
    case 'strings':
      return (
        <g>
          <circle cx="100" cy="132" r="64" fill={accent} stroke="var(--ink)" strokeWidth="2" />
          <circle cx="100" cy="132" r="22" fill="var(--ink)" />
          {Array.from({ length: 6 }, (_, i) => (
            <line key={i} x1={82 + i * 7} y1="0" x2={82 + i * 7} y2="240" stroke={fg} strokeWidth="1.6" />
          ))}
        </g>
      )
    case 'circles':
      return (
        <g fill="none" stroke={fg} strokeWidth="2">
          <circle cx="70" cy="150" r="48" fill={accent} />
          <circle cx="70" cy="150" r="30" />
          <circle cx="146" cy="96" r="34" fill="var(--white)" />
          <circle cx="146" cy="96" r="18" />
          <line x1="30" y1="24" x2="118" y2="88" strokeWidth="5" strokeLinecap="round" />
          <line x1="178" y1="190" x2="120" y2="140" strokeWidth="5" strokeLinecap="round" />
        </g>
      )
    case 'wave':
      return (
        <g fill="none" strokeLinecap="round">
          {Array.from({ length: 15 }, (_, i) => {
            const h = 20 + Math.abs(Math.sin(i * 0.8)) * 86
            return <line key={i} x1={24 + i * 11} y1={130 - h / 2} x2={24 + i * 11} y2={130 + h / 2} stroke={i % 4 === 1 ? accent : fg} strokeWidth="6" />
          })}
        </g>
      )
    case 'arcs':
      return (
        <g fill="none" stroke={fg} strokeWidth="2">
          {[90, 70, 50, 30].map((r, i) => (
            <path key={r} d={`M ${100 - r} 200 A ${r} ${r} 0 0 1 ${100 + r} 200`} fill={i === 1 ? accent : 'none'} />
          ))}
          <line x1="16" y1="52" x2="184" y2="92" strokeWidth="4" strokeLinecap="round" />
        </g>
      )
    case 'dots':
      return (
        <g>
          <circle cx="72" cy="140" r="54" fill={accent} stroke="var(--ink)" strokeWidth="2" />
          <circle cx="72" cy="140" r="20" fill="var(--ink)" />
          <circle cx="152" cy="150" r="36" fill="var(--ink)" />
          <circle cx="152" cy="150" r="13" fill={accent} />
          {Array.from({ length: 16 }, (_, i) => (
            <circle key={i} cx={24 + (i % 8) * 22} cy={30 + Math.floor(i / 8) * 22} r={i % 4 === 0 ? 6 : 3.5} fill={fg} />
          ))}
        </g>
      )
    case 'sun':
      return (
        <g>
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2
            return <line key={i} x1={100 + Math.cos(a) * 50} y1={124 + Math.sin(a) * 50} x2={100 + Math.cos(a) * 84} y2={124 + Math.sin(a) * 84} stroke={fg} strokeWidth="4" strokeLinecap="round" />
          })}
          <circle cx="100" cy="124" r="38" fill={accent} stroke="var(--ink)" strokeWidth="2" />
        </g>
      )
    case 'grid':
      return (
        <g>
          {Array.from({ length: 30 }, (_, i) => {
            const on = [0, 4, 7, 9, 12, 16, 19, 20, 23, 27, 28].includes(i)
            return <rect key={i} x={22 + (i % 6) * 27} y={64 + Math.floor(i / 6) * 27} width="21" height="21" rx="4" fill={on ? accent : 'none'} stroke={fg} strokeWidth="1.6" />
          })}
        </g>
      )
    default:
      return null
  }
}

export default function Poster({ poster, title, className = '' }) {
  return (
    <svg className={`poster ${className}`} viewBox="0 0 200 240" role="img" aria-label={`${title} artwork`} preserveAspectRatio="xMidYMid slice" style={{ background: poster.bg }}>
      <Art kind={poster.kind} fg={poster.fg} accent={poster.accent} />
    </svg>
  )
}
