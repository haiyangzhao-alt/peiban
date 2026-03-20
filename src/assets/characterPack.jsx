const fallbackPalette = {
  body: '#d4ead7',
  belly: '#fff7ed',
  accent: '#7aa67c',
  outline: '#2f2b22',
  blush: '#f0c9c2',
}

const palettes = {
  panda: { body: '#ffffff', belly: '#f3ede2', accent: '#263238', outline: '#263238', blush: '#f0c9c2' },
  dog: { body: '#d5a06a', belly: '#fff0df', accent: '#9d5b28', outline: '#513721', blush: '#f0b48f' },
  owl: { body: '#7d84b8', belly: '#eef0fa', accent: '#e5a54f', outline: '#334', blush: '#d7bfd6' },
  fox: { body: '#e18445', belly: '#fff2e1', accent: '#9f431e', outline: '#4b2a17', blush: '#f3b3a3' },
  tiger: { body: '#f2ab43', belly: '#fff0db', accent: '#7c3611', outline: '#563014', blush: '#efad8d' },
  cat: { body: '#bca99b', belly: '#faf1ea', accent: '#8f7566', outline: '#54463d', blush: '#efc1b5' },
  rabbit: { body: '#f3d6e3', belly: '#fff5fb', accent: '#d98cab', outline: '#7a5365', blush: '#f4b9c9' },
  dolphin: { body: '#73bbe3', belly: '#edf9ff', accent: '#4f9ece', outline: '#28516b', blush: '#f0c9c2' },
}

function paletteFor(animalId, color) {
  return palettes[animalId] || { ...fallbackPalette, body: color || fallbackPalette.body }
}

function Face({ p, children }) {
  return (
    <>
      <ellipse className="rig-shadow" cx="70" cy="120" rx="28" ry="9" fill="rgba(43, 38, 28, 0.14)" />
      <g className="rig-head">
        {children}
        <ellipse className="rig-face" cx="70" cy="70" rx="40" ry="38" fill={p.body} />
        <ellipse className="rig-belly" cx="70" cy="78" rx="28" ry="24" fill={p.belly} />
        <ellipse className="animal-eye" cx="56" cy="66" rx="5" ry="6" fill={p.outline} />
        <ellipse className="animal-eye" cx="84" cy="66" rx="5" ry="6" fill={p.outline} />
        <circle cx="46" cy="79" r="5" fill={p.blush} opacity="0.72" />
        <circle cx="94" cy="79" r="5" fill={p.blush} opacity="0.72" />
        <ellipse cx="70" cy="78" rx="7" ry="5" fill={p.outline} />
        <path d="M59 91c6 5 16 5 22 0" fill="none" stroke={p.outline} strokeWidth="4" strokeLinecap="round" />
      </g>
    </>
  )
}

function PandaRig({ p, pose = 'idle' }) {
  const isSleep = pose === 'sleep' || pose === 'rest'
  const isWave = pose === 'wave'
  const isPlay = pose === 'play'
  const isEat = pose === 'eat-bamboo' || pose === 'read'
  const isWalk = pose === 'walk'
  const isSit = pose === 'sit'
  const isHappy = pose === 'happy'
  const isSad = pose === 'sad'
  const isThinking = pose === 'thinking'
  const isSurprised = pose === 'surprised'
  const isBlush = pose === 'blush'

  const eyePathLeft = isSleep
    ? 'M41 64c5 2 13 2 18 0'
    : isPlay || isHappy
      ? 'M42 61c4-3 12-3 16 1'
      : isSad
        ? 'M42 66c4-4 12-5 16-1'
        : isThinking
          ? 'M41 62c5 1 13 1 18 0'
          : isSurprised
            ? 'M43 62c5-5 12-5 16 0'
            : 'M41 62c5 5 13 5 18 0'
  const eyePathRight = isSleep
    ? 'M81 64c5 2 13 2 18 0'
    : isPlay || isHappy
      ? 'M82 61c4-3 12-3 16 1'
      : isSad
        ? 'M82 66c4-4 12-5 16-1'
        : isThinking
          ? 'M81 62c5 1 13 1 18 0'
          : isSurprised
            ? 'M83 62c5-5 12-5 16 0'
            : 'M81 62c5 5 13 5 18 0'
  const mouthPath = isSleep
    ? 'M60 88c4 3 16 3 20 0'
    : isPlay || isHappy
      ? 'M58 88c4 7 20 7 24 0'
      : isSad
        ? 'M60 93c3-4 17-4 20 0'
        : isThinking
          ? 'M62 90c5 2 9 2 14 0'
          : isSurprised
            ? 'M66 90c2 3 6 3 8 0'
    : isWave
        ? 'M58 87c4 6 18 8 24 2'
        : 'M57 87c3 4 7 6 13 6 6 0 10-2 13-6'

  const bodyY = isSleep ? 96 : isSit ? 90 : 86
  const leftArm = isWave ? 'M42 94c-12 -2-14 -20-4 -31' : isEat ? 'M52 92c4 8 8 16 12 23' : 'M42 92c-7 11-8 23-5 35'
  const rightArm = isWave ? 'M98 92c12 -2 14 -18 6 -28' : isEat ? 'M88 92c-4 8-8 16-12 23' : 'M98 92c7 11 8 23 5 35'

  return (
    <>
      <ellipse className="rig-shadow" cx="70" cy="124" rx="32" ry="8" fill="rgba(43, 38, 28, 0.14)" />
      <g className="rig-head">
        <ellipse cx="43" cy="34" rx="18" ry="19" fill={p.outline} className="rig-ear-left" />
        <ellipse cx="97" cy="34" rx="18" ry="19" fill={p.outline} className="rig-ear-right" />
        <ellipse cx="43" cy="36" rx="11" ry="11" fill="#241d1d" opacity="0.72" />
        <ellipse cx="97" cy="36" rx="11" ry="11" fill="#241d1d" opacity="0.72" />
        <path d="M66 18c5-5 14-7 19-3 3 3 1 8-6 10" fill="none" stroke="#b08868" strokeWidth="4" strokeLinecap="round" />
        <path d="M30 70c2-24 22-42 40-45h2c19 2 37 12 44 30 4 10 2 26-4 38-7 12-18 18-42 18-23 0-34-5-41-16-7-11-10-17-9-25z" fill="#fbf0da" stroke="#b08868" strokeWidth="2.5" />
        <path d="M36 74c5 18 18 29 34 31" fill="none" stroke="#fff7ea" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
        <path d="M102 73c-5 18-18 29-34 31" fill="none" stroke="#efd9bd" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
        <ellipse cx="50" cy="60" rx="14" ry="18" fill="#3c3535" opacity="0.92" />
        <ellipse cx="90" cy="60" rx="14" ry="18" fill="#3c3535" opacity="0.92" />
        {!isSleep && !isThinking ? <circle cx="49" cy="61" r="2.2" fill="rgba(255,255,255,0.7)" /> : null}
        {!isSleep && !isThinking ? <circle cx="89" cy="61" r="2.2" fill="rgba(255,255,255,0.7)" /> : null}
        <path className="animal-eye" d={eyePathLeft} fill="none" stroke="#191315" strokeWidth="3.6" strokeLinecap="round" />
        <path className="animal-eye" d={eyePathRight} fill="none" stroke="#191315" strokeWidth="3.6" strokeLinecap="round" />
        <circle cx="41" cy="75" r={isBlush ? '8.2' : '6.5'} fill="#ffb49d" opacity={isBlush ? '0.96' : '0.88'} />
        <circle cx="99" cy="75" r={isBlush ? '8.2' : '6.5'} fill="#ffb49d" opacity={isBlush ? '0.96' : '0.88'} />
        <ellipse cx="70" cy={isSurprised ? '78' : '76'} rx={isSurprised ? '6' : '8'} ry={isSurprised ? '7' : '6'} fill="#1f1718" />
        <ellipse cx="70" cy="73" rx="4.5" ry="2.2" fill="rgba(255,255,255,0.35)" />
        {!isSleep ? <path d="M70 79v5" fill="none" stroke="#1f1718" strokeWidth="3" strokeLinecap="round" /> : null}
        <path d={mouthPath} fill="none" stroke="#1f1718" strokeWidth="3.2" strokeLinecap="round" />
        {isThinking ? <circle cx="97" cy="36" r="4" fill="#7ab7ff" opacity="0.9" /> : null}
        {isSurprised ? <circle cx="102" cy="33" r="4.5" fill="#ffcb6d" opacity="0.95" /> : null}
        {isSurprised ? <circle cx="108" cy="26" r="3" fill="#ff9d7c" opacity="0.9" /> : null}
      </g>
      <g className="rig-body">
        <path d={`M42 ${bodyY}c5-6 14-9 28-10h2c13 1 23 3 28 10 6 8 8 19 8 33 0 15-2 23-8 29-6 7-15 10-30 10s-24-3-30-10c-6-7-8-15-8-29 0-15 2-26 10-33z`} fill="#2a2325" stroke="#1a1416" strokeWidth="2.5" />
        <ellipse cx="70" cy={isSleep ? '111' : '106'} rx="26" ry={isSleep ? '26' : '30'} fill="#faeed7" className="rig-belly" />
        <path d={`M49 ${bodyY + 2}c6 4 13 7 21 8 8 1 17 1 25-1 5-1 9-4 14-7`} fill="none" stroke="#fbf3e6" strokeWidth="4.5" strokeLinecap="round" opacity="0.72" />
        <path className="rig-arm-left" d={leftArm} fill="none" stroke="#241d1d" strokeWidth="14" strokeLinecap="round" />
        <path className="rig-arm-right" d={rightArm} fill="none" stroke="#241d1d" strokeWidth="14" strokeLinecap="round" />
        <path className="animal-leg animal-leg-left" d={isWalk ? 'M57 128c-8 8-10 18-8 24' : isSleep ? 'M58 132c-6 6-9 12-8 18' : 'M57 128c-4 8-4 15-2 21'} fill="none" stroke="#191315" strokeWidth="14" strokeLinecap="round" />
        <path className="animal-leg animal-leg-right" d={isWalk ? 'M83 128c8 8 10 18 8 24' : isSleep ? 'M82 132c6 6 9 12 8 18' : 'M83 128c4 8 4 15 2 21'} fill="none" stroke="#191315" strokeWidth="14" strokeLinecap="round" />
        {isEat ? (
          <>
            <path d="M58 98c6 2 12 6 18 10" fill="none" stroke="#5da53d" strokeWidth="6" strokeLinecap="round" />
            <path d="M74 96c2 8 2 14 0 22" fill="none" stroke="#6ec549" strokeWidth="5" strokeLinecap="round" />
            <path d="M80 100c-4 2-8 6-10 12" fill="none" stroke="#76cb51" strokeWidth="5" strokeLinecap="round" />
          </>
        ) : null}
        {isPlay ? <circle cx="96" cy="110" r="8" fill="#ff9e4a" stroke="#f05b40" strokeWidth="2.5" /> : null}
        {isWave ? <path d="M98 67c10 1 15 5 17 12" fill="none" stroke="rgba(255,188,88,0.8)" strokeWidth="3" strokeLinecap="round" /> : null}
      </g>
    </>
  )
}

function DogRig({ p }) {
  return (
    <>
      <Face p={p}>
        <path d="M36 46c9-18 22-20 25 10-10-2-17-6-25-10z" fill={p.accent} className="rig-ear-left" />
        <path d="M104 46c-9-18-22-20-25 10 10-2 17-6 25-10z" fill={p.accent} className="rig-ear-right" />
      </Face>
      <g className="rig-body">
        <path className="animal-tail" d="M102 100c14 0 24 8 26 18" fill="none" stroke={p.accent} strokeWidth="10" strokeLinecap="round" />
        <path className="rig-arm-left" d="M44 98c-8 10-10 18-8 28" fill="none" stroke={p.body} strokeWidth="12" strokeLinecap="round" />
        <path className="rig-arm-right" d="M96 98c8 10 10 18 8 28" fill="none" stroke={p.body} strokeWidth="12" strokeLinecap="round" />
        <path className="animal-leg animal-leg-left" d="M60 108c-2 9-4 16-4 22" fill="none" stroke={p.accent} strokeWidth="10" strokeLinecap="round" />
        <path className="animal-leg animal-leg-right" d="M80 108c2 9 4 16 4 22" fill="none" stroke={p.accent} strokeWidth="10" strokeLinecap="round" />
      </g>
    </>
  )
}

function OwlRig({ p }) {
  return (
    <>
      <Face p={p}>
        <path d="M48 42l10-18 10 18z" fill={p.accent} />
        <path d="M92 42 82 24 72 42z" fill={p.accent} />
        <circle cx="56" cy="66" r="10" fill="rgba(255,255,255,0.85)" />
        <circle cx="84" cy="66" r="10" fill="rgba(255,255,255,0.85)" />
        <polygon points="70,74 78,82 62,82" fill={p.accent} className="animal-decor" />
      </Face>
      <g className="rig-body">
        <path className="rig-arm-left" d="M40 92c6 14 12 22 20 26" fill="none" stroke={p.body} strokeWidth="12" strokeLinecap="round" />
        <path className="rig-arm-right" d="M100 92c-6 14-12 22-20 26" fill="none" stroke={p.body} strokeWidth="12" strokeLinecap="round" />
        <path className="animal-leg animal-leg-left" d="M62 108c-2 10-4 16-4 22" fill="none" stroke={p.outline} strokeWidth="8" strokeLinecap="round" />
        <path className="animal-leg animal-leg-right" d="M78 108c2 10 4 16 4 22" fill="none" stroke={p.outline} strokeWidth="8" strokeLinecap="round" />
      </g>
    </>
  )
}

function FoxRig({ p }) {
  return (
    <>
      <Face p={p}>
        <path d="M44 42l12-18 12 18z" fill={p.accent} />
        <path d="M96 42 84 24 72 42z" fill={p.accent} />
      </Face>
      <g className="rig-body">
        <path className="animal-tail" d="M100 96c16 6 20 20 10 28" fill="none" stroke={p.accent} strokeWidth="12" strokeLinecap="round" />
        <path className="rig-arm-left" d="M44 98c-6 10-8 18-6 28" fill="none" stroke={p.body} strokeWidth="12" strokeLinecap="round" />
        <path className="rig-arm-right" d="M96 98c6 10 8 18 6 28" fill="none" stroke={p.body} strokeWidth="12" strokeLinecap="round" />
        <path className="animal-leg animal-leg-left" d="M60 108c-2 9-4 16-4 22" fill="none" stroke={p.accent} strokeWidth="10" strokeLinecap="round" />
        <path className="animal-leg animal-leg-right" d="M80 108c2 9 4 16 4 22" fill="none" stroke={p.accent} strokeWidth="10" strokeLinecap="round" />
      </g>
    </>
  )
}

function TigerRig({ p }) {
  return (
    <>
      <Face p={p}>
        <path d="M44 40l12-18 12 18z" fill={p.accent} />
        <path d="M96 40 84 22 72 40z" fill={p.accent} />
        <path d="M60 42h6v28h-6z M74 42h6v28h-6z M50 48h6v24h-6z M84 48h6v24h-6z" fill={p.accent} className="animal-decor" />
      </Face>
      <g className="rig-body">
        <path className="animal-tail" d="M102 100c16 2 24 10 24 22" fill="none" stroke={p.accent} strokeWidth="10" strokeLinecap="round" />
        <path className="rig-arm-left" d="M42 98c-8 10-10 20-8 28" fill="none" stroke={p.body} strokeWidth="12" strokeLinecap="round" />
        <path className="rig-arm-right" d="M98 98c8 10 10 20 8 28" fill="none" stroke={p.body} strokeWidth="12" strokeLinecap="round" />
        <path className="animal-leg animal-leg-left" d="M58 108c-2 10-4 18-4 24" fill="none" stroke={p.accent} strokeWidth="10" strokeLinecap="round" />
        <path className="animal-leg animal-leg-right" d="M82 108c2 10 4 18 4 24" fill="none" stroke={p.accent} strokeWidth="10" strokeLinecap="round" />
      </g>
    </>
  )
}

function CatRig({ p }) {
  return (
    <>
      <Face p={p}>
        <path d="M44 42l10-18 14 18z" fill={p.accent} />
        <path d="M96 42 86 24 72 42z" fill={p.accent} />
        <path d="M48 82H34 M92 82h14" fill="none" stroke={p.accent} strokeWidth="3" strokeLinecap="round" />
      </Face>
      <g className="rig-body">
        <path className="animal-tail" d="M102 98c16 8 18 24 10 30" fill="none" stroke={p.accent} strokeWidth="10" strokeLinecap="round" />
        <path className="rig-arm-left" d="M44 100c-4 10-6 16-4 26" fill="none" stroke={p.body} strokeWidth="10" strokeLinecap="round" />
        <path className="rig-arm-right" d="M96 100c4 10 6 16 4 26" fill="none" stroke={p.body} strokeWidth="10" strokeLinecap="round" />
        <path className="animal-leg animal-leg-left" d="M58 110c-2 9-4 15-4 20" fill="none" stroke={p.accent} strokeWidth="10" strokeLinecap="round" />
        <path className="animal-leg animal-leg-right" d="M82 110c2 9 4 15 4 20" fill="none" stroke={p.accent} strokeWidth="10" strokeLinecap="round" />
      </g>
    </>
  )
}

function RabbitRig({ p }) {
  return (
    <>
      <Face p={p}>
        <ellipse cx="52" cy="18" rx="8" ry="22" fill={p.accent} className="rig-ear-left" />
        <ellipse cx="88" cy="18" rx="8" ry="22" fill={p.accent} className="rig-ear-right" />
        <ellipse cx="52" cy="20" rx="3" ry="15" fill="#ffeef6" />
        <ellipse cx="88" cy="20" rx="3" ry="15" fill="#ffeef6" />
      </Face>
      <g className="rig-body">
        <circle className="animal-tail" cx="98" cy="102" r="10" fill="#ffffff" />
        <path className="rig-arm-left" d="M44 100c-8 8-8 16-6 24" fill="none" stroke={p.body} strokeWidth="10" strokeLinecap="round" />
        <path className="rig-arm-right" d="M96 100c8 8 8 16 6 24" fill="none" stroke={p.body} strokeWidth="10" strokeLinecap="round" />
        <path className="animal-leg animal-leg-left" d="M58 110c-3 8-8 14-10 20" fill="none" stroke={p.accent} strokeWidth="10" strokeLinecap="round" />
        <path className="animal-leg animal-leg-right" d="M82 110c3 8 8 14 10 20" fill="none" stroke={p.accent} strokeWidth="10" strokeLinecap="round" />
      </g>
    </>
  )
}

function DolphinRig({ p }) {
  return (
    <>
      <ellipse className="rig-shadow" cx="72" cy="122" rx="30" ry="9" fill="rgba(43, 38, 28, 0.14)" />
      <g className="rig-body">
        <path className="rig-head" d="M34 78c0-28 32-48 62-42 20 4 28 18 28 30 0 12-10 24-28 30-30 10-62 8-62-18z" fill={p.body} />
        <path d="M44 78c0-16 20-28 42-26 12 2 18 10 18 18 0 8-8 16-18 20-22 8-42 4-42-12z" fill={p.belly} />
        <circle className="animal-eye" cx="86" cy="64" r="5" fill={p.outline} />
        <path d="M90 78c8 0 14 4 16 10" fill="none" stroke={p.outline} strokeWidth="4" strokeLinecap="round" />
        <path className="rig-arm-left" d="M64 92c-10 8-18 14-22 20" fill="none" stroke={p.accent} strokeWidth="10" strokeLinecap="round" />
        <path className="rig-arm-right" d="M100 86c12 6 18 14 22 22" fill="none" stroke={p.accent} strokeWidth="10" strokeLinecap="round" />
        <path className="animal-tail" d="M24 78c-14 6-20 16-18 28" fill="none" stroke={p.accent} strokeWidth="12" strokeLinecap="round" />
      </g>
    </>
  )
}

const rigs = {
  panda: PandaRig,
  dog: DogRig,
  owl: OwlRig,
  fox: FoxRig,
  tiger: TigerRig,
  cat: CatRig,
  rabbit: RabbitRig,
  dolphin: DolphinRig,
}

export function CharacterSprite({ animalId, pose = 'idle', color = '#d4ead7', className = '', label = '' }) {
  const p = paletteFor(animalId, color)
  const Rig = rigs[animalId] || PandaRig

  return (
    <svg className={`island-animal-svg animal-${animalId} pose-${pose} ${className}`.trim()} viewBox="0 0 140 140" role="img" aria-label={label || animalId}>
      <Rig p={p} pose={pose} />
    </svg>
  )
}
