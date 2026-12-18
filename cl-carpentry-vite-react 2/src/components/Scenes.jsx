/* Placeholder line drawings used until the client sends real before/after photos. */
const C = {
  wall: '#E8E5DF', floor: '#D4D0C7', skirt: '#F7F6F2', ink: '#171717', stone: '#8B8B82',
  timber: '#A67C52', dark: '#2B2B29', box: '#B8AD9D', glass: '#DDE3E4', plaster: '#D9D5CB',
}
const FLOOR = 340

const Room = ({ children }) => (
  <>
    <rect width="600" height="400" fill={C.wall} />
    <rect y={FLOOR} width="600" height="60" fill={C.floor} />
    <rect y={FLOOR - 10} width="600" height="10" fill={C.skirt} stroke={C.ink} strokeOpacity=".3" />
    {children}
  </>
)

function Bottles({ x, y, w }) {
  const cols = [C.box, C.stone, C.timber, '#F7F6F2']
  const out = []
  let cx = x + 8
  let i = 0
  while (cx < x + w - 16) {
    const bw = 8 + ((i * 3) % 5)
    const bh = 22 + ((i * 7) % 14)
    out.push(<rect key={i} x={cx} y={y - bh} width={bw} height={bh} rx="2" fill={cols[i % 4]} stroke={C.ink} strokeOpacity=".5" strokeWidth=".8" />)
    cx += bw + 6
    i++
  }
  return <>{out}</>
}

/* Commercial fit-out: bare room, then seating, slatted wall and bar */
function Lounge({ after }) {
  return (
    <Room>
      {!after && (
        <>
          <path d="M0,70 H600" stroke={C.stone} strokeWidth="3" strokeDasharray="14 6" />
          <rect x="262" y="0" width="52" height={FLOOR - 10} fill={C.plaster} stroke={C.ink} strokeOpacity=".4" />
          <rect x="470" y="124" width="76" height="206" fill={C.dark} stroke={C.ink} strokeWidth="2" />
          <circle cx="528" cy="230" r="4" fill={C.box} />
          <rect x="70" y="290" width="64" height="40" fill={C.box} stroke={C.ink} strokeOpacity=".6" />
          <rect x="144" y="312" width="52" height="18" fill="#CFC6B8" stroke={C.ink} strokeOpacity=".6" />
        </>
      )}
      {after && (
        <>
          <rect x="40" y="44" width="520" height="8" fill={C.timber} />
          <rect x="40" y="52" width="520" height="258" fill="#CFC9BD" />
          {Array.from({ length: 34 }, (_, i) => (
            <rect key={i} x={46 + i * 15.2} y="52" width="7" height="258" fill={C.stone} />
          ))}
          {[130, 230, 470].map((x) => (
            <g key={x}>
              <line x1={x} y1="0" x2={x} y2="84" stroke={C.ink} strokeWidth="1.5" />
              <circle cx={x} cy="94" r="11" fill={C.timber} stroke={C.ink} strokeWidth="1.5" />
            </g>
          ))}
          <rect x="60" y="262" width="250" height="78" fill={C.dark} />
          <rect x="60" y="250" width="250" height="14" fill={C.stone} stroke={C.ink} strokeWidth="1.5" />
          <rect x="60" y="190" width="250" height="62" fill={C.stone} stroke={C.ink} strokeWidth="1.5" />
          {[100, 140, 180, 220, 260].map((x) => (
            <line key={x} x1={x} y1="194" x2={x} y2="250" stroke={C.ink} strokeOpacity=".5" />
          ))}
          <rect x="60" y="184" width="250" height="8" fill={C.timber} />
          <rect x="120" y="296" width="110" height="8" fill={C.timber} stroke={C.ink} />
          <rect x="170" y="304" width="10" height="36" fill={C.ink} />
          {[150, 200].map((y) => (
            <g key={y}>
              <rect x="390" y={y} width="160" height="6" fill={C.timber} />
              <Bottles x={390} y={y} w={160} />
            </g>
          ))}
          <rect x="380" y="254" width="180" height="86" fill={C.dark} />
          {[410, 440, 470, 500, 530].map((x) => (
            <line key={x} x1={x} y1="262" x2={x} y2="334" stroke={C.stone} strokeOpacity=".45" />
          ))}
          <rect x="374" y="244" width="192" height="12" fill={C.timber} stroke={C.ink} strokeWidth="1.5" />
        </>
      )}
    </Room>
  )
}

/* Loft conversion: bare roof timbers, then a finished bedroom */
function Loft({ after }) {
  return (
    <>
      <rect width="600" height="400" fill={C.wall} />
      <rect y={FLOOR} width="600" height="60" fill={C.floor} />
      <polygon points="40,340 300,70 560,340" fill={after ? '#F7F6F2' : C.plaster} stroke={C.ink} strokeWidth="2.5" />
      {!after && (
        <>
          <g stroke={C.timber} strokeWidth="7" strokeLinecap="square" fill="none">
            <line x1="170" y1="205" x2="430" y2="205" />
            <line x1="170" y1="205" x2="300" y2="340" />
            <line x1="430" y1="205" x2="300" y2="340" />
            <line x1="300" y1="70" x2="300" y2="205" />
          </g>
          <rect x="40" y="328" width="520" height="12" fill={C.timber} stroke={C.ink} />
          <rect x="88" y="296" width="62" height="32" fill={C.box} stroke={C.ink} strokeOpacity=".6" />
          <rect x="455" y="300" width="50" height="28" fill="#CFC6B8" stroke={C.ink} strokeOpacity=".6" />
        </>
      )}
      {after && (
        <>
          <polygon points="127,250 184,190 204,208 147,268" fill={C.glass} stroke={C.ink} strokeWidth="1.5" />
          <line x1="155.5" y1="220" x2="175.5" y2="238" stroke={C.ink} strokeWidth="1.5" />
          <line x1="300" y1="82" x2="300" y2="128" stroke={C.ink} strokeWidth="1.5" />
          <circle cx="300" cy="138" r="10" fill={C.timber} stroke={C.ink} strokeWidth="1.5" />
          <rect x="300" y="232" width="130" height="70" fill={C.stone} stroke={C.ink} strokeWidth="1.5" />
          <rect x="290" y="296" width="170" height="26" fill="#F7F6F2" stroke={C.ink} strokeWidth="1.5" />
          <rect x="312" y="282" width="44" height="16" fill="#F7F6F2" stroke={C.ink} strokeWidth="1.5" />
          <rect x="368" y="282" width="44" height="16" fill="#F7F6F2" stroke={C.ink} strokeWidth="1.5" />
          <rect x="290" y="322" width="170" height="12" fill={C.dark} />
          <rect x="250" y="300" width="32" height="34" fill={C.timber} stroke={C.ink} strokeWidth="1.5" />
          <rect x="40" y="334" width="520" height="6" fill={C.timber} />
        </>
      )}
    </>
  )
}

/* Rear extension: plain back wall, then a wider glazed extension */
function Extension({ after }) {
  const win = (x, y, w, h) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={w} height={h} fill={C.glass} stroke={C.ink} strokeWidth="1.5" />
      <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke={C.ink} strokeWidth="1.5" />
    </g>
  )
  return (
    <>
      <rect width="600" height="400" fill={C.wall} />
      <rect y={FLOOR} width="600" height="60" fill={C.floor} />
      <polygon points="76,92 524,92 496,52 104,52" fill={C.dark} />
      <rect x="90" y="92" width="420" height="168" fill={C.plaster} stroke={C.ink} strokeWidth="2" />
      {win(150, 118, 70, 84)}
      {win(380, 118, 70, 84)}
      {!after && (
        <>
          <rect x="90" y="260" width="420" height="80" fill={C.plaster} stroke={C.ink} strokeWidth="2" />
          {win(150, 280, 90, 60)}
          <rect x="380" y="272" width="60" height="68" fill={C.dark} stroke={C.ink} strokeWidth="1.5" />
        </>
      )}
      {after && (
        <>
          <polygon points="236,256 256,234 344,234 364,256" fill={C.glass} stroke={C.ink} strokeWidth="1.5" />
          <rect x="50" y="256" width="500" height="10" fill={C.timber} stroke={C.ink} strokeWidth="1.5" />
          <rect x="50" y="266" width="500" height="74" fill={C.plaster} stroke={C.ink} strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={110 + i * 63.3} y="274" width="63.3" height="66" fill={C.glass} stroke={C.ink} strokeWidth="1.5" />
          ))}
        </>
      )}
    </>
  )
}

const MAP = { lounge: Lounge, loft: Loft, extension: Extension }

export function Scene({ kind, after, viewBox = '0 0 600 400', label }) {
  const S = MAP[kind]
  return (
    <svg viewBox={viewBox} preserveAspectRatio="xMidYMid slice" role="img" aria-label={label || `${after ? 'After' : 'Before'} drawing, ${kind}`}>
      <S after={after} />
    </svg>
  )
}
