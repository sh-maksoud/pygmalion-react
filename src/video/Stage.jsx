import { CAST, ELIZA_LOOKS } from './cast.js';

function Hat({ type }) {
  if (type === 'top') return <g fill="#16161c"><rect x="-20" y="-196" width="40" height="34" rx="3" /><rect x="-31" y="-166" width="62" height="7" rx="3" /></g>;
  if (type === 'cap') return <path d="M-27 -157 Q0 -190 25 -160 L38 -153 L-26 -153 Z" fill="#3d3a2c" />;
  if (type === 'straw') return <g><path d="M-21 -163 Q0 -192 21 -163 Z" fill="#2c3f66" /><ellipse cx="0" cy="-162" rx="33" ry="6" fill="#37507f" /></g>;
  if (type === 'wide') return <g><path d="M-22 -164 Q0 -190 22 -164 Z" fill="#241b2b" /><ellipse cx="0" cy="-163" rx="40" ry="7" fill="#33263d" /></g>;
  if (type === 'feather' || type === 'plume') {
    return (
      <g>
        <ellipse cx="0" cy="-163" rx="38" ry="7" fill={type === 'plume' ? '#2d2c7d' : '#43204f'} />
        <path d="M-21 -164 Q0 -190 21 -164 Z" fill={type === 'plume' ? '#3b3aa0' : '#5a2a69'} />
        <path d="M8 -178 q18 -34 40 -26 q-12 6 -14 16 q-8 12 -22 14" fill={type === 'plume' ? '#c2356b' : '#e9e4ee'} />
      </g>
    );
  }
  return null;
}

// شخصية مرسومة؛ نقطة الأصل بين القدمين والرأس عند y = -140
function Figure({ id, look, talking, speaking, flip }) {
  const c = { ...CAST[id], ...(id === 'eliza' ? ELIZA_LOOKS[look] : null) };
  return (
    <g className={`fig ${speaking ? 'speaking' : ''}`}>
      <ellipse cx="0" cy="3" rx="46" ry="8" fill="#000" opacity="0.28" />
      <g className={talking ? 'fig-body talking' : 'fig-body'} transform={flip ? 'scale(-1,1)' : undefined}>
        {c.male ? (
          <g>
            <path d="M-22 -52 L-24 0 L-6 0 L-2 -52 Z M22 -52 L24 0 L6 0 L2 -52 Z" fill={c.bottom} />
            <path d="M-31 -48 Q-34 -112 -14 -118 L14 -118 Q34 -112 31 -48 Z" fill={c.top} />
            <path d="M-10 -118 L0 -92 L10 -118 Z" fill="#f4f1ea" />
            <path d="M-3 -112 L3 -112 L2 -90 L-2 -90 Z" fill="#7a2030" />
          </g>
        ) : (
          <g>
            <path d="M-23 -68 Q-34 -34 -46 0 L46 0 Q34 -34 23 -68 Z" fill={c.bottom} />
            <path d="M-23 -66 Q-30 -112 -12 -118 L12 -118 Q30 -112 23 -66 Z" fill={c.top} />
            <path d="M-8 -118 L0 -104 L8 -118 Z" fill="#f4f1ea" />
          </g>
        )}
        {c.blossoms && [[-30, -20], [18, -34], [-8, -58], [28, -8], [-14, -92], [12, -80]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.5" fill="#fff" />)}
        {c.jewels && <path d="M-11 -114 Q0 -98 11 -114" fill="none" stroke="#bfe9ff" strokeWidth="3" strokeDasharray="1 5" strokeLinecap="round" />}
        <path d="M-24 -108 Q-42 -84 -34 -62" stroke={c.top} strokeWidth="13" fill="none" strokeLinecap="round" />
        <path className="fig-arm" d="M24 -108 Q42 -84 34 -62" stroke={c.top} strokeWidth="13" fill="none" strokeLinecap="round" />
        <circle cx="-34" cy="-59" r="6" fill={c.skin} />
        <circle cx="34" cy="-59" r="6" fill={c.skin} />
        <rect x="-6" y="-126" width="12" height="12" fill={c.skin} />
        {c.style !== 'short' && c.style !== 'messy' && <ellipse cx="0" cy="-143" rx="28" ry="27" fill={c.hair} />}
        {c.style === 'high' && <circle cx="0" cy="-171" r="13" fill={c.hair} />}
        {c.style === 'bun' && <circle cx="-23" cy="-143" r="11" fill={c.hair} />}
        <ellipse cx="0" cy="-141" rx="22" ry="25" fill={c.skin} />
        <path
          d={c.style === 'messy' ? 'M-25 -142 L-27 -166 L-14 -161 L-8 -174 L2 -164 L13 -173 L16 -160 L27 -163 L24 -142 Q14 -159 0 -156 Q-16 -158 -25 -142 Z' : 'M-23 -142 Q-26 -170 0 -169 Q26 -170 23 -142 Q14 -160 -2 -156 Q-16 -154 -23 -142 Z'}
          fill={c.hair}
        />
        <g className="fig-eyes" fill="#2a1c14"><ellipse cx="-8" cy="-143" rx="2.6" ry="3.2" /><ellipse cx="9" cy="-143" rx="2.6" ry="3.2" /></g>
        <path d="M-13 -151 Q-8 -154 -3 -151 M4 -151 Q9 -154 14 -151" stroke={c.hair} strokeWidth="2" fill="none" />
        <path d="M1 -141 L-1 -133 L3 -133" stroke="#a86f52" strokeWidth="1.4" fill="none" />
        {c.stubble && <path d="M-20 -134 Q0 -108 20 -134 Q10 -118 0 -118 Q-10 -118 -20 -134 Z" fill={c.hair} opacity="0.6" />}
        <ellipse className="fig-mouth" cx="1" cy="-126" rx="6" ry="1.8" fill="#8c2f35" />
        {c.moustache && <path d={c.moustache === 'big' ? 'M-17 -127 Q-6 -137 1 -131 Q8 -137 19 -127 Q8 -126 1 -129 Q-6 -126 -17 -127 Z' : 'M-9 -129 Q-3 -133 1 -131 Q5 -133 11 -129 Q5 -129 1 -130 Q-3 -129 -9 -129 Z'} fill={c.hair} />}
        <Hat type={c.hat} />
        {c.basket && (
          <g transform="translate(46,-46)">
            <path d="M-17 0 Q0 -26 17 0" stroke="#8a5a24" strokeWidth="3" fill="none" />
            {['#e0486a', '#f2a93b', '#c05ac9', '#e0486a'].map((color, i) => <circle key={i} cx={-12 + i * 8} cy={-2 - (i % 2) * 5} r="5" fill={color} />)}
            <path d="M-19 0 L19 0 L13 20 L-13 20 Z" fill="#b57b35" />
          </g>
        )}
      </g>
    </g>
  );
}

const Books = ({ x }) => (
  <g transform={`translate(${x},40)`}>
    <rect width="170" height="230" fill="#4a2b17" />
    {[0, 1, 2, 3].map((row) => (
      <g key={row} transform={`translate(8,${10 + row * 55})`}>
        {Array.from({ length: 13 }, (_, i) => (
          <rect key={i} x={i * 12} y={(i * 7 + row * 3) % 11} width="10" height={44 - ((i * 7 + row * 3) % 11)} fill={['#8c2f39', '#2f5d50', '#33507a', '#b08a3e'][(i + row) % 4]} />
        ))}
        <rect y="44" width="158" height="5" fill="#2e190c" />
      </g>
    ))}
  </g>
);

const Fireplace = () => (
  <g transform="translate(330,150)">
    <rect width="150" height="140" fill="#6e4430" /><rect x="-12" y="-10" width="174" height="16" fill="#8a5a3f" />
    <rect x="30" y="46" width="90" height="94" fill="#190d08" />
    <path className="flame" d="M55 138 Q45 105 68 82 Q66 106 80 104 Q76 88 92 70 Q112 106 98 138 Z" fill="#f59e0b" />
    <path className="flame slow" d="M65 138 Q62 116 76 104 Q92 122 86 138 Z" fill="#fde047" />
  </g>
);

const Window = ({ x, night }) => (
  <g transform={`translate(${x},50)`}>
    <rect width="110" height="170" rx="55" fill={night ? '#172554' : '#bfe3f5'} stroke="#f1e4c8" strokeWidth="8" />
    <path d="M55 0 V170 M0 90 H110" stroke="#f1e4c8" strokeWidth="5" />
    {night && <circle cx="80" cy="48" r="13" fill="#fef9c3" />}
  </g>
);

function Background({ type }) {
  if (type === 'rain') {
    return (
      <g>
        <rect width="800" height="450" fill="#2b3a4d" />
        <path d="M120 80 L400 8 L680 80 Z" fill="#7d7f84" /><rect x="120" y="80" width="560" height="24" fill="#94969b" />
        {[150, 270, 500, 620].map((x) => <g key={x} fill="#b3b4b7"><rect x={x} y="104" width="34" height="220" /><rect x={x - 7} y="104" width="48" height="12" /><rect x={x - 7} y="312" width="48" height="12" /></g>)}
        <rect x="360" y="170" width="80" height="154" rx="40" fill="#3a2a1e" />
        <rect y="324" width="800" height="126" fill="#51535a" />
        {Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={(i * 83) % 800} cy={340 + ((i * 37) % 100)} rx="26" ry="7" fill="#62646b" />)}
      </g>
    );
  }
  const walls = { study: '#6b2f2a', parlour: '#7a4a2e', drawing: '#8fae9c', ball: '#e7cf93', night: '#2d2438' };
  return (
    <g>
      <rect width="800" height="450" fill={walls[type]} />
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={i * 52 + 12} width="14" height="320" fill="#fff" opacity="0.05" />)}
      <rect y="320" width="800" height="130" fill={type === 'ball' ? '#a9743f' : '#4c2f1d'} />
      <ellipse cx="400" cy="400" rx="330" ry="42" fill={type === 'drawing' ? '#b9677a' : '#7a2433'} opacity="0.65" />
      {type === 'study' && <><Books x={20} /><Books x={610} /><Fireplace /></>}
      {type === 'parlour' && <><Fireplace /><Books x={610} /><Window x={80} /></>}
      {type === 'drawing' && <><Window x={90} /><Window x={600} /><rect x="340" y="80" width="120" height="90" fill="#f4ead2" stroke="#b08a3e" strokeWidth="8" /></>}
      {type === 'night' && <><Window x={90} night /><Fireplace /><Books x={610} /></>}
      {type === 'ball' && (
        <>
          {[80, 345, 610].map((x) => <Window key={x} x={x} night />)}
          <g stroke="#a67c1e" strokeWidth="4" fill="none"><path d="M400 0 V44 M345 62 Q400 100 455 62" /></g>
          {[345, 372, 400, 428, 455].map((x, i) => <circle key={x} className="flame" cx={x} cy={56 + [0, 12, 18, 12, 0][i]} r="6" fill="#fff3a3" />)}
        </>
      )}
    </g>
  );
}

function Effect({ type }) {
  if (type === 'basket') {
    return (
      <g transform="translate(400,330)">
        <g className="fx-tumble"><path d="M-34 0 L34 0 L24 36 L-24 36 Z" fill="#b57b35" /><path d="M-30 0 Q0 -44 30 0" stroke="#8a5a24" strokeWidth="5" fill="none" /></g>
        {Array.from({ length: 12 }, (_, i) => <circle key={i} className="fx-scatter" style={{ '--dx': `${(i - 5.5) * 26}px`, '--dy': `${60 + (i % 3) * 18}px`, animationDelay: `${i * 0.04}s` }} r="8" fill={['#e0486a', '#f2a93b', '#c05ac9', '#f5f0e6'][i % 4]} />)}
      </g>
    );
  }
  if (type === 'coins') {
    return <g>{Array.from({ length: 9 }, (_, i) => <g key={i} className="fx-drop" style={{ animationDelay: `${i * 0.17}s` }}><circle cx={320 + i * 20} cy="80" r="10" fill="#f6c945" stroke="#9a7416" strokeWidth="2" /></g>)}</g>;
  }
  if (type === 'music' || type === 'laugh') {
    return <g>{Array.from({ length: 7 }, (_, i) => <text key={i} className="fx-float" style={{ animationDelay: `${i * 0.35}s` }} x={130 + i * 90} y="170" fontSize="28" fontWeight="800" fill="#fde68a">{type === 'laugh' ? 'Ha!' : i % 2 ? '♪' : '♫'}</text>)}</g>;
  }
  if (type === 'startle') return <text className="fx-pop" x="400" y="110" textAnchor="middle" fontSize="70" fontWeight="900" fill="#fde047">!</text>;
  const icon = { umbrella: '☂️', cloth: '◻️', wallet: '💷', ring: '💍' }[type];
  return icon ? <text className={type === 'ring' ? 'fx-throw' : 'fx-pop'} x="400" y="130" textAnchor="middle" fontSize="60" fill="#fff">{icon}</text> : null;
}

export default function Stage({ bg, look, cast, speaker, talking, title, effect, effectKey }) {
  const gap = 800 / (cast.length + 1);
  const scale = cast.length > 4 ? 1.18 : 1.35;
  return (
    <svg viewBox="0 0 800 450" className="stage-svg" direction="ltr" role="img" aria-label={title}>
      <Background type={bg} />
      {cast.map((id, i) => {
        const x = gap * (i + 1);
        const active = speaker === id || speaker === 'all';
        return (
          <g key={id} className="fig-slot" style={{ transform: `translate(${x}px, 405px) scale(${active ? scale * 1.07 : scale})` }}>
            <g className={x > 400 ? 'fig-enter from-right' : 'fig-enter'}>
              <Figure id={id} look={look} speaking={active} talking={active && talking} flip={x > 400} />
            </g>
            <g className="fig-label">
              <rect x="-48" y="9" width="96" height="19" rx="9.5" fill={active ? '#C59B27' : '#000'} opacity={active ? 1 : 0.55} />
              <text y="22.5" textAnchor="middle" fontSize="11" fontWeight="700" fill={active ? '#1E1B18' : '#fff'}>{CAST[id].en}</text>
            </g>
          </g>
        );
      })}
      {effect && <Effect key={effectKey} type={effect} />}
      {bg === 'rain' && (
        <g className="rain" stroke="#cfe3ff" strokeWidth="1.6" opacity="0.55">
          {Array.from({ length: 90 }, (_, i) => {
            const x = (i * 97) % 820;
            const y = ((i * 53) % 450) - 450;
            return <path key={i} d={`M${x} ${y} l-5 18 M${x} ${y + 450} l-5 18`} />;
          })}
        </g>
      )}
    </svg>
  );
}
