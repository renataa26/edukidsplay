import type { JSX, ReactNode } from 'react'

/* Ilustrasi kartun SVG asli, ramah anak. viewBox 0 0 200 200 */

const S = ({ children, ...rest }: { children: ReactNode }) => (
  <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" {...rest}>{children}</svg>
)
const Eyes = ({ x1 = 82, x2 = 118, y = 92, r = 7 }: { x1?: number; x2?: number; y?: number; r?: number }) => (
  <>
    <circle cx={x1} cy={y} r={r} fill="#34435A" /><circle cx={x2} cy={y} r={r} fill="#34435A" />
    <circle cx={x1 + 2} cy={y - 2} r={r * 0.35} fill="#fff" /><circle cx={x2 + 2} cy={y - 2} r={r * 0.35} fill="#fff" />
  </>
)
const Smile = ({ x = 100, y = 118, w = 14 }: { x?: number; y?: number; w?: number }) => (
  <path d={`M${x - w} ${y} Q${x} ${y + w} ${x + w} ${y}`} stroke="#34435A" strokeWidth="4" fill="none" strokeLinecap="round" />
)
const Blush = () => (<><circle cx="66" cy="112" r="9" fill="#FFB5CC" opacity=".65" /><circle cx="134" cy="112" r="9" fill="#FFB5CC" opacity=".65" /></>)

export function AnimalArt({ id }: { id: string }): JSX.Element {
  switch (id) {
    case 'cat':
      return <S>
        <path d="M58 68 L50 28 L86 48 Z" fill="#F7B267" /><path d="M142 68 L150 28 L114 48 Z" fill="#F7B267" />
        <path d="M62 60 L58 40 L78 50 Z" fill="#FFB5CC" /><path d="M138 60 L142 40 L122 50 Z" fill="#FFB5CC" />
        <ellipse cx="100" cy="108" rx="58" ry="52" fill="#F7B267" />
        <Eyes /><Smile y={124} w={10} /><Blush />
        <path d="M96 110 h8 l-4 5 z" fill="#FF8FA8" />
        <path d="M52 116 h30 M52 124 h30 M118 116 h30 M118 124 h30" stroke="#8A5A2B" strokeWidth="2.5" strokeLinecap="round" />
      </S>
    case 'dog':
      return <S>
        <ellipse cx="48" cy="92" rx="20" ry="40" fill="#A9713D" /><ellipse cx="152" cy="92" rx="20" ry="40" fill="#A9713D" />
        <ellipse cx="100" cy="104" rx="56" ry="54" fill="#D9A066" />
        <ellipse cx="100" cy="126" rx="28" ry="22" fill="#FBEBD2" />
        <Eyes y={88} /><circle cx="100" cy="112" r="8" fill="#34435A" /><Smile y={132} w={12} />
        <path d="M100 120 v8" stroke="#34435A" strokeWidth="3" strokeLinecap="round" />
      </S>
    case 'cow':
      return <S>
        <path d="M52 62 Q30 40 36 66" stroke="#A0726B" strokeWidth="10" fill="none" strokeLinecap="round" /><path d="M148 62 Q170 40 164 66" stroke="#A0726B" strokeWidth="10" fill="none" strokeLinecap="round" />
        <ellipse cx="100" cy="104" rx="62" ry="56" fill="#FFFFFF" stroke="#E5DCCB" strokeWidth="3" />
        <ellipse cx="70" cy="72" rx="18" ry="14" fill="#34435A" /><ellipse cx="138" cy="134" rx="14" ry="10" fill="#34435A" />
        <ellipse cx="100" cy="130" rx="34" ry="24" fill="#FFD6D6" /><circle cx="86" cy="128" r="4" fill="#34435A" /><circle cx="114" cy="128" r="4" fill="#34435A" /><Smile y={140} w={8} />
        <Eyes y={94} />
      </S>
    case 'chicken':
      return <S>
        <path d="M84 44 q8 -18 18 -4 q10 -16 18 2 q16 -6 8 14" fill="#E9554E" />
        <ellipse cx="100" cy="108" rx="52" ry="54" fill="#FFF4D6" stroke="#F2DDA8" strokeWidth="3" />
        <Eyes y={96} /><path d="M100 108 l18 8 l-18 9 z" fill="#F7A63B" /><path d="M100 118 q8 -6 0 -10" stroke="#E9554E" strokeWidth="4" fill="none" />
        <ellipse cx="82" cy="140" rx="18" ry="16" fill="#FFE2B0" /><ellipse cx="118" cy="140" rx="18" ry="16" fill="#FFE2B0" />
      </S>
    case 'duck':
      return <S>
        <ellipse cx="100" cy="120" rx="66" ry="50" fill="#FFD66B" />
        <circle cx="112" cy="80" r="40" fill="#FFE08A" />
        <Eyes x1={102} x2={128} y={74} r={6} />
        <path d="M130 88 q34 -4 34 12 q-22 8 -38 0 z" fill="#F79B3B" />
        <ellipse cx="70" cy="128" rx="26" ry="16" fill="#F2B93B" />
      </S>
    case 'goat':
      return <S>
        <path d="M74 52 Q64 20 82 30" stroke="#B59B7D" strokeWidth="10" fill="none" strokeLinecap="round" /><path d="M126 52 Q136 20 118 30" stroke="#B59B7D" strokeWidth="10" fill="none" strokeLinecap="round" />
        <ellipse cx="40" cy="100" rx="18" ry="10" fill="#E4D5BF" /><ellipse cx="160" cy="100" rx="18" ry="10" fill="#E4D5BF" />
        <ellipse cx="100" cy="108" rx="54" ry="52" fill="#F2E8D5" />
        <path d="M88 146 q12 20 24 0 q-12 8 -24 0z" fill="#FFFFFF" stroke="#DDD0B8" strokeWidth="2" />
        <Eyes y={92} /><ellipse cx="100" cy="122" rx="8" ry="6" fill="#34435A" /><Smile y={136} w={8} /><Blush />
      </S>
    case 'horse':
      return <S>
        <path d="M60 60 L58 28 L86 48 Z" fill="#A9713D" /><path d="M140 60 L142 28 L114 48 Z" fill="#A9713D" />
        <ellipse cx="100" cy="102" rx="52" ry="56" fill="#B77B45" />
        <path d="M56 78 q14 -22 30 -8 q8 -24 28 -10 q16 -14 26 8 q-42 -10 -84 10z" fill="#6B4423" />
        <ellipse cx="100" cy="140" rx="30" ry="24" fill="#E4B98A" />
        <circle cx="88" cy="138" r="4" fill="#34435A" /><circle cx="112" cy="138" r="4" fill="#34435A" />
        <Eyes y={96} /><Smile y={152} w={8} />
      </S>
    case 'bird':
      return <S>
        <ellipse cx="100" cy="112" rx="56" ry="46" fill="#6CCBFF" />
        <ellipse cx="100" cy="128" rx="34" ry="26" fill="#BFE9FF" />
        <circle cx="100" cy="78" r="36" fill="#7FD3FF" />
        <Eyes x1={88} x2={112} y={74} r={6} />
        <path d="M100 82 l14 7 l-14 8 z" fill="#F7A63B" />
        <path d="M40 108 q-24 6 -12 26 q22 -8 30 -22z" fill="#4DB8F0" /><path d="M160 108 q24 6 12 26 q-22 -8 -30 -22z" fill="#4DB8F0" />
        <path d="M86 168 l6 14 M100 170 v14 M114 168 l-6 14" stroke="#F7A63B" strokeWidth="5" strokeLinecap="round" />
      </S>
    case 'elephant':
      return <S>
        <ellipse cx="46" cy="96" rx="30" ry="42" fill="#A9B4C7" /><ellipse cx="154" cy="96" rx="30" ry="42" fill="#A9B4C7" />
        <ellipse cx="52" cy="98" rx="16" ry="26" fill="#C3CDDD" /><ellipse cx="148" cy="98" rx="16" ry="26" fill="#C3CDDD" />
        <ellipse cx="100" cy="96" rx="52" ry="52" fill="#B7C2D4" />
        <Eyes x1={80} x2={120} y={88} r={6} />
        <path d="M100 110 q-6 34 12 48 q22 16 22 -10" stroke="#9AA6BA" strokeWidth="26" fill="none" strokeLinecap="round" />
        <Blush />
      </S>
    case 'lion':
      return <S>
        <circle cx="100" cy="106" r="72" fill="#E8A33D" />
        {Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2; return <circle key={i} cx={100 + Math.cos(a) * 66} cy={106 + Math.sin(a) * 66} r="22" fill="#E8A33D" /> })}
        <circle cx="100" cy="106" r="46" fill="#FFD66B" />
        <circle cx="62" cy="66" r="15" fill="#FFD66B" stroke="#E8A33D" strokeWidth="4" /><circle cx="138" cy="66" r="15" fill="#FFD66B" stroke="#E8A33D" strokeWidth="4" />
        <Eyes x1={84} x2={116} y={98} r={6} />
        <path d="M94 112 h12 l-6 7 z" fill="#8A5A2B" />
        <path d="M100 119 v6 M100 125 q-8 8 -14 0 M100 125 q8 8 14 0" stroke="#34435A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </S>
    case 'tiger':
      return <S>
        <circle cx="100" cy="108" r="58" fill="#F7A63B" />
        <circle cx="56" cy="58" r="18" fill="#F7A63B" /><circle cx="144" cy="58" r="18" fill="#F7A63B" />
        <circle cx="56" cy="58" r="9" fill="#FFD6A8" /><circle cx="144" cy="58" r="9" fill="#FFD6A8" />
        <path d="M80 62 q8 -12 16 0 M104 62 q8 -12 16 0" stroke="#34435A" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M70 120 q10 6 20 0 M110 120 q10 6 20 0" stroke="#34435A" strokeWidth="4" fill="none" strokeLinecap="round" />
        <ellipse cx="100" cy="124" rx="30" ry="22" fill="#FFF3DC" />
        <Eyes y={100} r={6} /><path d="M94 114 h12 l-6 7 z" fill="#F28A8A" />
        <path d="M100 121 v5 M100 126 q-8 8 -14 0 M100 126 q8 8 14 0" stroke="#34435A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </S>
    case 'monkey':
      return <S>
        <circle cx="42" cy="112" r="20" fill="#A9713D" /><circle cx="158" cy="112" r="20" fill="#A9713D" />
        <circle cx="42" cy="112" r="10" fill="#F2C49B" /><circle cx="158" cy="112" r="10" fill="#F2C49B" />
        <circle cx="100" cy="104" r="52" fill="#A9713D" />
        <circle cx="76" cy="98" r="24" fill="#F2C49B" /><circle cx="124" cy="98" r="24" fill="#F2C49B" />
        <ellipse cx="100" cy="128" rx="36" ry="26" fill="#F2C49B" />
        <Eyes y={96} r={6} /><circle cx="94" cy="120" r="3" fill="#34435A" /><circle cx="106" cy="120" r="3" fill="#34435A" />
        <path d="M84 134 q16 14 32 0" stroke="#34435A" strokeWidth="4" fill="none" strokeLinecap="round" />
      </S>
    case 'rabbit':
      return <S>
        <ellipse cx="78" cy="46" rx="15" ry="42" fill="#FFF6F8" stroke="#F0D9E0" strokeWidth="3" transform="rotate(-8 78 46)" />
        <ellipse cx="122" cy="46" rx="15" ry="42" fill="#FFF6F8" stroke="#F0D9E0" strokeWidth="3" transform="rotate(8 122 46)" />
        <ellipse cx="78" cy="48" rx="7" ry="30" fill="#FFC9D6" transform="rotate(-8 78 48)" /><ellipse cx="122" cy="48" rx="7" ry="30" fill="#FFC9D6" transform="rotate(8 122 48)" />
        <circle cx="100" cy="112" r="50" fill="#FFF6F8" stroke="#F0D9E0" strokeWidth="3" />
        <Eyes y={104} r={7} /><ellipse cx="100" cy="122" rx="7" ry="5" fill="#FF8FA8" />
        <path d="M100 126 v6 M100 132 q-8 6 -12 0 M100 132 q8 6 12 0" stroke="#34435A" strokeWidth="3.5" fill="none" strokeLinecap="round" /><Blush />
      </S>
    case 'giraffe':
      return <S>
        <rect x="92" y="112" width="16" height="72" rx="8" fill="#F7C66B" />
        <circle cx="100" cy="86" r="44" fill="#FFD66B" />
        <rect x="94" y="34" width="6" height="18" rx="3" fill="#A9713D" /><rect x="100" y="34" width="6" height="18" rx="3" fill="#A9713D" />
        <circle cx="90" cy="36" r="5" fill="#A9713D" /><circle cx="110" cy="36" r="5" fill="#A9713D" />
        <ellipse cx="60" cy="70" rx="12" ry="8" fill="#FFD66B" transform="rotate(-25 60 70)" /><ellipse cx="140" cy="70" rx="12" ry="8" fill="#FFD66B" transform="rotate(25 140 70)" />
        <circle cx="68" cy="80" r="8" fill="#E8A33D" /><circle cx="132" cy="80" r="8" fill="#E8A33D" /><circle cx="120" cy="112" r="7" fill="#E8A33D" /><circle cx="94" cy="150" r="7" fill="#E8A33D" />
        <Eyes y={84} r={6} /><ellipse cx="100" cy="108" rx="22" ry="16" fill="#FFE9C4" />
        <circle cx="92" cy="106" r="3" fill="#34435A" /><circle cx="108" cy="106" r="3" fill="#34435A" /><Smile y={116} w={8} />
      </S>
    case 'zebra':
      return <S>
        <path d="M58 70 L54 36 L84 52 Z" fill="#FFFFFF" stroke="#34435A" strokeWidth="3" /><path d="M142 70 L146 36 L116 52 Z" fill="#FFFFFF" stroke="#34435A" strokeWidth="3" />
        <ellipse cx="100" cy="108" rx="56" ry="52" fill="#FFFFFF" stroke="#34435A" strokeWidth="3" />
        <path d="M84 46 q6 -16 12 0 M104 46 q6 -16 12 0" stroke="#34435A" strokeWidth="5" fill="none" />
        <path d="M56 100 q10 8 0 16 M64 82 q8 10 -2 18 M146 100 q-10 8 0 16 M136 82 q-8 10 2 18" stroke="#34435A" strokeWidth="5" fill="none" strokeLinecap="round" />
        <ellipse cx="100" cy="132" rx="26" ry="20" fill="#D9DEE6" />
        <Eyes y={92} r={6} /><circle cx="94" cy="130" r="3" fill="#34435A" /><circle cx="106" cy="130" r="3" fill="#34435A" /><Smile y={140} w={8} />
      </S>
    case 'panda':
      return <S>
        <circle cx="56" cy="56" r="20" fill="#34435A" /><circle cx="144" cy="56" r="20" fill="#34435A" />
        <circle cx="100" cy="106" r="56" fill="#FFFFFF" stroke="#E5E9EF" strokeWidth="3" />
        <ellipse cx="74" cy="98" rx="20" ry="24" fill="#34435A" transform="rotate(-20 74 98)" /><ellipse cx="126" cy="98" rx="20" ry="24" fill="#34435A" transform="rotate(20 126 98)" />
        <circle cx="76" cy="98" r="7" fill="#FFFFFF" /><circle cx="124" cy="98" r="7" fill="#FFFFFF" /><circle cx="77" cy="99" r="4" fill="#34435A" /><circle cx="123" cy="99" r="4" fill="#34435A" />
        <ellipse cx="100" cy="124" rx="10" ry="7" fill="#34435A" />
        <path d="M100 131 v5 M100 136 q-8 8 -14 0 M100 136 q8 8 14 0" stroke="#34435A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </S>
    case 'frog':
      return <S>
        <circle cx="68" cy="62" r="24" fill="#7BC96F" /><circle cx="132" cy="62" r="24" fill="#7BC96F" />
        <circle cx="68" cy="62" r="13" fill="#FFFFFF" /><circle cx="132" cy="62" r="13" fill="#FFFFFF" />
        <circle cx="70" cy="64" r="6" fill="#34435A" /><circle cx="130" cy="64" r="6" fill="#34435A" />
        <ellipse cx="100" cy="120" rx="62" ry="50" fill="#7BC96F" />
        <ellipse cx="100" cy="138" rx="40" ry="26" fill="#D9F2C8" />
        <path d="M72 122 q28 22 56 0" stroke="#34435A" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="84" cy="134" r="3" fill="#34435A" /><circle cx="116" cy="134" r="3" fill="#34435A" />
        <ellipse cx="50" cy="160" rx="20" ry="10" fill="#5FB356" /><ellipse cx="150" cy="160" rx="20" ry="10" fill="#5FB356" />
      </S>
    case 'fish':
      return <S>
        <ellipse cx="92" cy="104" rx="58" ry="42" fill="#6CCBFF" />
        <path d="M146 104 L186 74 V134 Z" fill="#4DB8F0" />
        <path d="M84 64 Q100 30 118 62 Z" fill="#4DB8F0" /><path d="M84 144 Q100 172 118 144 Z" fill="#4DB8F0" />
        <path d="M70 80 Q86 104 70 128" stroke="#FFFFFF" strokeWidth="5" fill="none" opacity=".7" />
        <circle cx="58" cy="96" r="10" fill="#FFFFFF" /><circle cx="60" cy="97" r="5" fill="#34435A" />
        <path d="M40 112 q10 -6 20 0" stroke="#34435A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <circle cx="100" cy="104" r="6" fill="#BFE9FF" /><circle cx="122" cy="96" r="5" fill="#BFE9FF" />
      </S>
    case 'turtle':
      return <S>
        <ellipse cx="46" cy="146" rx="16" ry="10" fill="#8FCF6A" /><ellipse cx="154" cy="150" rx="16" ry="10" fill="#8FCF6A" />
        <path d="M28 128 Q30 44 100 40 Q170 44 172 128 Z" fill="#4CB963" />
        <path d="M100 44 V128 M100 62 L70 78 M100 62 L130 78 M100 92 L62 110 M100 92 L138 110 M100 120 H164 M100 120 H36" stroke="#2F8F4E" strokeWidth="4" fill="none" />
        <rect x="24" y="124" width="152" height="14" rx="7" fill="#8FCF6A" />
        <circle cx="160" cy="108" r="24" fill="#8FCF6A" /><circle cx="170" cy="100" r="5" fill="#34435A" />
        <path d="M164 118 q8 4 12 -2" stroke="#34435A" strokeWidth="3" fill="none" strokeLinecap="round" />
      </S>
    case 'butterfly':
      return <S>
        <ellipse cx="62" cy="78" rx="44" ry="34" fill="#C5B3FF" transform="rotate(-20 62 78)" /><ellipse cx="138" cy="78" rx="44" ry="34" fill="#C5B3FF" transform="rotate(20 138 78)" />
        <ellipse cx="60" cy="138" rx="34" ry="28" fill="#FFB5CC" transform="rotate(15 60 138)" /><ellipse cx="140" cy="138" rx="34" ry="28" fill="#FFB5CC" transform="rotate(-15 140 138)" />
        <circle cx="62" cy="78" r="12" fill="#FFD66B" /><circle cx="138" cy="78" r="12" fill="#FFD66B" />
        <rect x="94" y="60" width="12" height="100" rx="6" fill="#34435A" transform="rotate(0 100 110)" />
        <circle cx="100" cy="52" r="11" fill="#34435A" />
        <path d="M94 44 q-10 -18 -22 -20 M106 44 q10 -18 22 -20" stroke="#34435A" strokeWidth="3" fill="none" strokeLinecap="round" />
      </S>
    case 'penguin':
      return <S>
        <ellipse cx="100" cy="112" rx="58" ry="66" fill="#34435A" />
        <ellipse cx="100" cy="124" rx="38" ry="50" fill="#FFFFFF" />
        <circle cx="82" cy="88" r="16" fill="#FFFFFF" /><circle cx="118" cy="88" r="16" fill="#FFFFFF" />
        <circle cx="84" cy="90" r="6" fill="#34435A" /><circle cx="116" cy="90" r="6" fill="#34435A" />
        <path d="M100 98 l16 10 l-16 10 z" fill="#F7A63B" />
        <path d="M44 100 q-18 30 -4 58 q10 -26 12 -46z" fill="#34435A" /><path d="M156 100 q18 30 4 58 q-10 -26 -12 -46z" fill="#34435A" />
        <ellipse cx="84" cy="174" rx="18" ry="8" fill="#F7A63B" /><ellipse cx="116" cy="174" rx="18" ry="8" fill="#F7A63B" />
      </S>
    case 'bee':
      return <S>
        <ellipse cx="58" cy="70" rx="30" ry="22" fill="#D6F2FF" opacity=".85" transform="rotate(-20 58 70)" /><ellipse cx="142" cy="70" rx="30" ry="22" fill="#D6F2FF" opacity=".85" transform="rotate(20 142 70)" />
        <ellipse cx="100" cy="116" rx="58" ry="42" fill="#FFD66B" />
        <rect x="78" y="80" width="14" height="72" rx="4" fill="#34435A" /><rect x="112" y="80" width="14" height="72" rx="4" fill="#34435A" />
        <circle cx="56" cy="106" r="22" fill="#FFD66B" />
        <circle cx="50" cy="102" r="6" fill="#34435A" /><circle cx="64" cy="102" r="6" fill="#34435A" />
        <path d="M48 114 q10 8 20 0" stroke="#34435A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M50 88 q-6 -16 -18 -18 M62 86 q0 -16 -8 -24" stroke="#34435A" strokeWidth="3" fill="none" strokeLinecap="round" />
      </S>
    default: return <S><circle cx="100" cy="100" r="60" fill="#FFD66B" /></S>
  }
}

export function VegetableArt({ id }: { id: string }): JSX.Element {
  switch (id) {
    case 'carrot':
      return <S>
        <path d="M82 58 L60 24 Q84 34 96 56 Z" fill="#4CB963" /><path d="M100 52 L100 18 Q118 38 110 58 Z" fill="#3DA655" /><path d="M112 60 L142 34 Q132 62 116 68 Z" fill="#4CB963" />
        <path d="M74 72 Q100 52 126 72 Q122 128 100 176 Q78 128 74 72 Z" fill="#FF9A3D" />
        <path d="M86 92 h14 M104 112 h14 M90 132 h10 M108 150 h8" stroke="#F27A1A" strokeWidth="4" strokeLinecap="round" />
      </S>
    case 'broccoli':
      return <S>
        <rect x="88" y="108" width="24" height="64" rx="10" fill="#8FCF6A" />
        <circle cx="70" cy="84" r="28" fill="#3F9E4C" /><circle cx="130" cy="84" r="28" fill="#3F9E4C" /><circle cx="100" cy="62" r="34" fill="#4CB963" />
        <circle cx="86" cy="90" r="24" fill="#4CB963" /><circle cx="116" cy="90" r="24" fill="#4CB963" />
        <circle cx="90" cy="66" r="5" fill="#8FE38A" opacity=".7" /><circle cx="118" cy="80" r="5" fill="#8FE38A" opacity=".7" />
      </S>
    case 'spinach':
      return <S>
        <path d="M100 176 V96" stroke="#4E9B4A" strokeWidth="7" strokeLinecap="round" />
        <path d="M100 120 Q52 110 48 62 Q96 58 100 108 Z" fill="#4CB963" /><path d="M100 104 Q150 96 154 44 Q104 42 100 92 Z" fill="#3DA655" />
        <path d="M100 148 Q64 148 60 112 Q94 108 100 138 Z" fill="#8FCF6A" /><path d="M100 140 Q136 140 140 104 Q106 100 100 130 Z" fill="#5FBF6E" />
      </S>
    case 'tomat':
      return <S>
        <circle cx="100" cy="112" r="66" fill="#F0524D" /><circle cx="76" cy="90" r="14" fill="#FF8A85" opacity=".6" />
        <path d="M100 48 q-8 -16 -24 -10 q10 6 12 18 q-18 0 -30 12 q18 2 26 8 q10 -10 16 -10 q6 0 16 10 q8 -6 26 -8 q-12 -12 -30 -12 q2 -12 12 -18 q-16 -6 -24 10z" fill="#3DA655" />
        <rect x="94" y="30" width="12" height="16" rx="5" fill="#4E9B4A" />
      </S>
    case 'potato':
      return <S>
        <ellipse cx="100" cy="106" rx="70" ry="52" fill="#D9A86A" transform="rotate(-12 100 106)" />
        <circle cx="70" cy="96" r="6" fill="#B98549" /><circle cx="120" cy="116" r="6" fill="#B98549" /><circle cx="138" cy="86" r="5" fill="#B98549" /><circle cx="94" cy="130" r="4" fill="#B98549" />
        <ellipse cx="84" cy="80" rx="18" ry="9" fill="#EBC58F" opacity=".7" />
      </S>
    case 'corn':
      return <S>
        <path d="M64 70 Q40 130 70 180 Q84 130 76 78 Z" fill="#5FBF6E" /><path d="M136 70 Q160 130 130 180 Q116 130 124 78 Z" fill="#4CB963" />
        <path d="M76 70 Q100 44 124 70 Q132 130 100 170 Q68 130 76 70 Z" fill="#FFD66B" />
        {[0, 1, 2, 3, 4].map(r => [0, 1, 2, 3].map(c => <circle key={`${r}${c}`} cx={84 + c * 11 + (r % 2) * 5} cy={78 + r * 18} r="4.5" fill="#F2B93B" />))}
      </S>
    case 'eggplant':
      return <S>
        <path d="M100 46 q-12 -18 4 -30 q6 14 14 18z" fill="#4E9B4A" /><path d="M100 52 q-24 -2 -34 10 q24 2 34 8 q10 -6 34 -8 q-10 -12 -34 -10z" fill="#4E9B4A" />
        <path d="M100 54 Q158 62 158 118 Q158 168 100 168 Q42 168 42 118 Q42 62 100 54 Z" fill="#8A5CC9" />
        <ellipse cx="72" cy="108" rx="10" ry="22" fill="#B48BE6" opacity=".7" />
      </S>
    case 'cucumber':
      return <S>
        <rect x="34" y="76" width="132" height="50" rx="25" fill="#5FBF6E" transform="rotate(-16 100 100)" />
        <circle cx="60" cy="104" r="4" fill="#3DA655" /><circle cx="88" cy="96" r="4" fill="#3DA655" /><circle cx="116" cy="88" r="4" fill="#3DA655" /><circle cx="144" cy="80" r="4" fill="#3DA655" />
        <rect x="52" y="96" width="14" height="6" rx="3" fill="#9BE38F" transform="rotate(-16 60 100)" />
      </S>
    case 'cabbage':
      return <S>
        <circle cx="100" cy="104" r="64" fill="#A8E6A3" /><circle cx="100" cy="104" r="46" fill="#C4F0BF" />
        <path d="M100 44 Q84 104 100 166 M60 74 Q100 104 140 74 M60 136 Q100 108 140 136" stroke="#7CCB7A" strokeWidth="4" fill="none" strokeLinecap="round" />
      </S>
    case 'pumpkin':
      return <S>
        <rect x="94" y="36" width="12" height="22" rx="5" fill="#4E9B4A" />
        <ellipse cx="68" cy="112" rx="38" ry="52" fill="#F7A63B" /><ellipse cx="132" cy="112" rx="38" ry="52" fill="#F7A63B" />
        <ellipse cx="100" cy="112" rx="40" ry="58" fill="#FFB84D" />
        <path d="M100 58 Q84 112 100 166 M100 58 Q116 112 100 166" stroke="#F7A63B" strokeWidth="3" fill="none" />
      </S>
    case 'kangkung':
      return <S>
        <path d="M100 176 V88" stroke="#4E9B4A" strokeWidth="7" strokeLinecap="round" />
        <path d="M100 96 Q60 86 56 48 Q98 44 100 88 Z" fill="#4CB963" /><path d="M100 88 Q140 80 148 44 Q102 42 100 82 Z" fill="#3DA655" />
        <path d="M100 132 Q72 132 68 102 Q96 98 100 124 Z" fill="#8FCF6A" /><path d="M100 128 Q130 130 134 100 Q104 98 100 120 Z" fill="#5FBF6E" />
      </S>
    case 'sawi':
      return <S>
        <path d="M100 176 V108" stroke="#E8F4D9" strokeWidth="14" strokeLinecap="round" />
        <path d="M100 112 Q54 104 50 52 Q98 48 100 100 Z" fill="#FFFFFF" /><path d="M100 104 Q148 96 150 46 Q102 44 100 94 Z" fill="#F6FBF0" />
        <path d="M100 130 Q72 132 68 104 Q96 100 100 126 Z" fill="#E8F4D9" /><path d="M100 124 Q132 130 134 100 Q104 98 100 118 Z" fill="#DDEFCC" />
      </S>
    case 'cauliflower':
      return <S>
        <rect x="88" y="112" width="24" height="60" rx="10" fill="#A8E6A3" />
        <circle cx="68" cy="88" r="26" fill="#FFF8E7" stroke="#EFE4CC" strokeWidth="3" /><circle cx="132" cy="88" r="26" fill="#FFF8E7" stroke="#EFE4CC" strokeWidth="3" />
        <circle cx="100" cy="66" r="30" fill="#FFFFFF" stroke="#EFE4CC" strokeWidth="3" /><circle cx="100" cy="98" r="26" fill="#FFF8E7" stroke="#EFE4CC" strokeWidth="3" />
        <circle cx="86" cy="72" r="4" fill="#EFE4CC" /><circle cx="114" cy="86" r="4" fill="#EFE4CC" /><circle cx="70" cy="96" r="4" fill="#EFE4CC" />
      </S>
    case 'paprika':
      return <S>
        <rect x="94" y="48" width="12" height="22" rx="5" fill="#4E9B4A" />
        <path d="M64 76 Q100 56 136 76 Q150 108 138 150 Q120 166 100 150 Q80 166 62 150 Q50 108 64 76 Z" fill="#F0524D" />
        <path d="M84 84 Q96 108 84 146 M116 84 Q104 108 116 146" stroke="#D63B36" strokeWidth="4" fill="none" strokeLinecap="round" />
        <ellipse cx="70" cy="100" rx="6" ry="16" fill="#FF8A85" opacity=".6" />
      </S>
    case 'onion':
      return <S>
        <path d="M100 62 Q82 34 92 20 Q100 36 100 54 Q100 36 108 20 Q118 34 100 62Z" fill="#4E9B4A" />
        <path d="M100 60 Q154 64 158 116 Q156 164 100 168 Q44 164 42 116 Q46 64 100 60Z" fill="#C5B3FF" />
        <path d="M100 62 V166 M76 64 Q62 116 78 164 M124 64 Q138 116 122 164" stroke="#A992E8" strokeWidth="3.5" fill="none" />
        <ellipse cx="62" cy="110" rx="8" ry="20" fill="#E4DBFF" opacity=".7" />
      </S>
    case 'mushroom':
      return <S>
        <rect x="86" y="106" width="28" height="62" rx="12" fill="#F7EAD2" />
        <path d="M32 112 Q36 46 100 44 Q164 46 168 112 Q100 124 32 112 Z" fill="#D9A066" />
        <circle cx="72" cy="78" r="10" fill="#F7EAD2" /><circle cx="118" cy="72" r="12" fill="#F7EAD2" /><circle cx="138" cy="100" r="7" fill="#F7EAD2" /><circle cx="62" cy="104" r="6" fill="#F7EAD2" />
      </S>
    case 'beans':
      return <S>
        <path d="M40 70 Q100 46 160 72" stroke="#3DA655" strokeWidth="16" fill="none" strokeLinecap="round" />
        <path d="M40 104 Q100 80 160 106" stroke="#5FBF6E" strokeWidth="16" fill="none" strokeLinecap="round" />
        <path d="M42 138 Q100 114 158 140" stroke="#4CB963" strokeWidth="16" fill="none" strokeLinecap="round" />
        <circle cx="60" cy="68" r="4" fill="#8FE38A" /><circle cx="100" cy="60" r="4" fill="#8FE38A" /><circle cx="140" cy="72" r="4" fill="#8FE38A" />
        <circle cx="76" cy="102" r="4" fill="#A8F0A0" /><circle cx="124" cy="100" r="4" fill="#A8F0A0" />
      </S>
    case 'lettuce':
      return <S>
        <circle cx="100" cy="104" r="64" fill="#8FCF6A" /><circle cx="100" cy="104" r="50" fill="#C4F0BF" />
        <path d="M100 44 Q82 104 100 166 M60 70 Q100 104 140 70 M58 134 Q100 108 142 134" stroke="#5FBF6E" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="70" cy="130" r="10" fill="#A8E6A3" opacity=".7" /><circle cx="132" cy="84" r="8" fill="#A8E6A3" opacity=".7" />
      </S>
    case 'bittergourd':
      return <S>
        <rect x="34" y="76" width="132" height="52" rx="26" fill="#5FBF6E" transform="rotate(-14 100 102)" />
        <path d="M56 82 q10 36 0 56 M84 76 q10 40 0 62 M112 72 q10 40 0 62 M140 70 q10 36 0 54" stroke="#3DA655" strokeWidth="4" fill="none" strokeLinecap="round" />
        <rect x="30" y="94" width="14" height="8" rx="4" fill="#3DA655" transform="rotate(-14 36 98)" />
      </S>
    case 'cassava':
      return <S>
        <path d="M100 44 Q150 60 158 110 Q156 150 128 164 Q100 168 96 140 Q92 108 76 84 Q74 56 100 44Z" fill="#C98B4A" />
        <path d="M104 60 Q134 80 138 112" stroke="#A9713D" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M100 50 Q88 40 96 30 Q106 40 120 34" fill="#4E9B4A" />
      </S>
    default: return <S><circle cx="100" cy="100" r="60" fill="#A8E6A3" /></S>
  }
}

const Wheel = ({ cx, cy, r = 18 }: { cx: number; cy: number; r?: number }) => (
  <><circle cx={cx} cy={cy} r={r} fill="#34435A" /><circle cx={cx} cy={cy} r={r * 0.45} fill="#D6DCE6" /></>
)

export function VehicleArt({ id }: { id: string }): JSX.Element {
  switch (id) {
    case 'car':
      return <S>
        <path d="M26 122 Q28 98 54 94 L76 64 Q84 54 98 54 L126 54 Q140 54 148 66 L166 94 Q180 98 180 116 V128 Q180 136 170 136 H30 Q22 136 22 128 Z" fill="#6CCBFF" />
        <path d="M84 64 L76 92 H100 V64 Z M110 64 V92 H142 L132 66 Q130 64 126 64 Z" fill="#D6F2FF" />
        <Wheel cx={60} cy={136} /><Wheel cx={146} cy={136} />
        <rect x="172" y="110" width="10" height="10" rx="4" fill="#FFD66B" />
      </S>
    case 'bus':
      return <S>
        <rect x="22" y="64" width="156" height="76" rx="18" fill="#FFD66B" />
        <rect x="34" y="76" width="30" height="24" rx="6" fill="#D6F2FF" /><rect x="72" y="76" width="30" height="24" rx="6" fill="#D6F2FF" /><rect x="110" y="76" width="30" height="24" rx="6" fill="#D6F2FF" /><rect x="148" y="76" width="22" height="24" rx="6" fill="#D6F2FF" />
        <rect x="22" y="112" width="156" height="10" fill="#F2B93B" />
        <Wheel cx={58} cy={142} /><Wheel cx={142} cy={142} />
      </S>
    case 'motorcycle':
      return <S>
        <circle cx="56" cy="132" r="26" fill="none" stroke="#34435A" strokeWidth="9" /><circle cx="148" cy="132" r="26" fill="none" stroke="#34435A" strokeWidth="9" />
        <path d="M56 132 L86 96 H128 L148 132 M86 96 L106 132 H128" stroke="#F0524D" strokeWidth="10" fill="none" strokeLinecap="round" />
        <rect x="98" y="76" width="34" height="18" rx="8" fill="#34435A" />
        <path d="M128 96 L140 72 H156" stroke="#34435A" strokeWidth="6" fill="none" strokeLinecap="round" />
        <rect x="60" y="70" width="34" height="16" rx="8" fill="#FFD66B" />
      </S>
    case 'bicycle':
      return <S>
        <circle cx="54" cy="128" r="32" fill="none" stroke="#34435A" strokeWidth="7" /><circle cx="146" cy="128" r="32" fill="none" stroke="#34435A" strokeWidth="7" />
        <path d="M54 128 L84 84 H126 L146 128 M84 84 L100 128 H54 M100 128 L126 84" stroke="#4CB963" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M126 84 L120 68 H138" stroke="#34435A" strokeWidth="6" fill="none" strokeLinecap="round" />
        <rect x="64" y="70" width="28" height="12" rx="6" fill="#34435A" />
      </S>
    case 'train':
      return <S>
        <rect x="26" y="62" width="100" height="66" rx="14" fill="#F0524D" />
        <rect x="112" y="44" width="54" height="84" rx="10" fill="#6CCBFF" />
        <rect x="122" y="56" width="34" height="24" rx="6" fill="#D6F2FF" />
        <circle cx="138" cy="112" r="12" fill="#FFD66B" />
        <rect x="34" y="76" width="26" height="22" rx="6" fill="#FFD66B" /><rect x="68" y="76" width="26" height="22" rx="6" fill="#FFD66B" />
        <rect x="20" y="128" width="150" height="10" rx="5" fill="#34435A" />
        <circle cx="54" cy="142" r="12" fill="#6B7A90" /><circle cx="100" cy="142" r="12" fill="#6B7A90" /><circle cx="146" cy="142" r="12" fill="#6B7A90" />
      </S>
    case 'truck':
      return <S>
        <rect x="18" y="68" width="104" height="72" rx="10" fill="#A8E6A3" />
        <path d="M122 86 H156 Q168 86 174 98 L182 114 V140 H122 Z" fill="#6CCBFF" />
        <rect x="132" y="94" width="26" height="18" rx="4" fill="#D6F2FF" />
        <Wheel cx={54} cy={144} /><Wheel cx={96} cy={144} /><Wheel cx={154} cy={144} />
      </S>
    case 'ambulance':
      return <S>
        <rect x="22" y="66" width="104" height="74" rx="12" fill="#FFFFFF" stroke="#D6DCE6" strokeWidth="3" />
        <path d="M126 88 H158 Q168 88 176 100 L182 116 V140 H126 Z" fill="#FFFFFF" stroke="#D6DCE6" strokeWidth="3" />
        <rect x="134" y="94" width="26" height="18" rx="4" fill="#D6F2FF" />
        <rect x="62" y="80" width="24" height="8" rx="2" fill="#F0524D" /><rect x="70" y="72" width="8" height="24" rx="2" fill="#F0524D" />
        <rect x="46" y="52" width="16" height="14" rx="5" fill="#F0524D" /><rect x="62" y="52" width="16" height="14" rx="5" fill="#6CCBFF" />
        <Wheel cx={58} cy={142} /><Wheel cx={152} cy={142} />
      </S>
    case 'plane':
      return <S>
        <path d="M16 112 Q24 92 60 90 H130 Q156 92 176 84 Q184 92 168 104 H128 L150 138 H130 L104 104 H70 L54 138 H38 L48 104 Z" fill="#FFFFFF" stroke="#C9D6E5" strokeWidth="3" />
        <path d="M70 90 Q74 60 96 60 Q110 60 112 90 Z" fill="#6CCBFF" />
        <circle cx="86" cy="76" r="5" fill="#D6F2FF" /><circle cx="98" cy="76" r="5" fill="#D6F2FF" />
        <path d="M130 96 H170" stroke="#6CCBFF" strokeWidth="5" strokeLinecap="round" />
      </S>
    case 'helicopter':
      return <S>
        <path d="M96 104 L164 92 L164 112 L96 118 Z" fill="#F2B93B" />
        <ellipse cx="88" cy="112" rx="54" ry="34" fill="#FFD66B" />
        <path d="M52 98 Q66 80 88 86 Q98 74 110 82 Q108 94 96 96" fill="#D6F2FF" stroke="#34435A" strokeWidth="4" />
        <rect x="40" y="58" width="128" height="7" rx="3" fill="#34435A" /><rect x="100" y="60" width="8" height="16" fill="#34435A" />
        <circle cx="158" cy="92" r="20" fill="none" stroke="#34435A" strokeWidth="5" />
        <path d="M40 146 H140 M54 146 L54 162 H126 L126 146" stroke="#34435A" strokeWidth="6" strokeLinecap="round" fill="none" />
      </S>
    case 'ship':
      return <S>
        <path d="M20 116 H180 L164 156 H40 Z" fill="#F0524D" />
        <rect x="56" y="76" width="88" height="40" rx="8" fill="#FFFFFF" />
        <rect x="82" y="50" width="36" height="30" rx="6" fill="#FFD66B" />
        <circle cx="74" cy="96" r="7" fill="#6CCBFF" /><circle cx="100" cy="96" r="7" fill="#6CCBFF" /><circle cx="126" cy="96" r="7" fill="#6CCBFF" />
        <rect x="88" y="24" width="24" height="28" rx="6" fill="#34435A" /><rect x="66" y="30" width="68" height="8" rx="4" fill="#34435A" />
        <path d="M8 172 q14 -10 28 0 q14 10 28 0 q14 -10 28 0 q14 10 28 0 q14 -10 28 0 q14 10 28 0 q14 -10 28 0" stroke="#6CCBFF" strokeWidth="7" fill="none" strokeLinecap="round" />
      </S>
    case 'boat':
      return <S>
        <path d="M30 116 H170 Q156 156 100 156 Q44 156 30 116 Z" fill="#D9A066" />
        <rect x="96" y="42" width="7" height="76" fill="#8A5A2B" />
        <path d="M103 48 L158 112 H103 Z" fill="#FFD66B" /><path d="M96 58 L50 112 H96 Z" fill="#A8E6A3" />
        <path d="M10 170 q15 -10 30 0 q15 10 30 0 q15 -10 30 0 q15 10 30 0 q15 -10 30 0 q15 10 30 0" stroke="#6CCBFF" strokeWidth="7" fill="none" strokeLinecap="round" />
      </S>
    case 'submarine':
      return <S>
        <ellipse cx="100" cy="112" rx="74" ry="40" fill="#FFD66B" />
        <rect x="84" y="56" width="34" height="28" rx="12" fill="#F2B93B" />
        <path d="M100 56 V40" stroke="#34435A" strokeWidth="6" strokeLinecap="round" /><circle cx="100" cy="38" r="5" fill="#F0524D" />
        <circle cx="64" cy="112" r="13" fill="#D6F2FF" stroke="#34435A" strokeWidth="4" /><circle cx="100" cy="112" r="13" fill="#D6F2FF" stroke="#34435A" strokeWidth="4" /><circle cx="136" cy="112" r="13" fill="#D6F2FF" stroke="#34435A" strokeWidth="4" />
        <path d="M174 96 L192 82 V142 L174 128 Z" fill="#F2B93B" />
        <path d="M30 156 q14 -8 28 0 q14 8 28 0 q14 -8 28 0 q14 8 28 0 q14 -8 28 0" stroke="#6CCBFF" strokeWidth="6" fill="none" strokeLinecap="round" />
      </S>
    case 'police':
      return <S>
        <path d="M26 122 Q28 98 54 94 L76 64 Q84 54 98 54 L126 54 Q140 54 148 66 L166 94 Q180 98 180 116 V128 Q180 136 170 136 H30 Q22 136 22 128 Z" fill="#FFFFFF" stroke="#D6DCE6" strokeWidth="3" />
        <path d="M84 64 L76 92 H100 V64 Z M110 64 V92 H142 L132 66 Q130 64 126 64 Z" fill="#6CCBFF" />
        <rect x="30" y="112" width="144" height="14" fill="#3F7FD6" />
        <rect x="86" y="40" width="12" height="14" rx="4" fill="#F0524D" /><rect x="102" y="40" width="12" height="14" rx="4" fill="#6CCBFF" />
        <Wheel cx={60} cy={136} /><Wheel cx={146} cy={136} />
      </S>
    case 'firetruck':
      return <S>
        <rect x="18" y="66" width="112" height="72" rx="10" fill="#F0524D" />
        <path d="M130 84 H158 Q168 84 176 98 L182 114 V138 H130 Z" fill="#F0524D" />
        <rect x="138" y="90" width="26" height="18" rx="4" fill="#D6F2FF" />
        <rect x="34" y="82" width="36" height="14" rx="4" fill="#FFD66B" /><rect x="76" y="82" width="30" height="14" rx="4" fill="#FFD66B" />
        <rect x="26" y="112" width="98" height="10" rx="4" fill="#FFFFFF" />
        <rect x="148" y="72" width="34" height="8" rx="4" fill="#D6DCE6" transform="rotate(-18 165 76)" />
        <Wheel cx={58} cy={140} /><Wheel cx={152} cy={140} />
      </S>
    case 'bajaj':
      return <S>
        <path d="M40 132 Q40 76 98 74 Q150 74 156 116 L156 132 Z" fill="#F7A63B" />
        <path d="M56 112 Q60 86 96 86 Q128 86 132 112 Z" fill="#D6F2FF" />
        <rect x="146" y="112" width="26" height="20" rx="6" fill="#34435A" />
        <circle cx="60" cy="138" r="20" fill="#34435A" /><circle cx="138" cy="138" r="20" fill="#34435A" />
        <circle cx="60" cy="138" r="7" fill="#D6DCE6" /><circle cx="138" cy="138" r="7" fill="#D6DCE6" />
        <rect x="70" y="62" width="56" height="10" rx="5" fill="#34435A" />
      </S>
    case 'delman':
      return <S>
        <path d="M150 100 L176 72 Q180 70 180 78 V112 Q180 120 172 120 H150 Z" fill="#D9A066" /><circle cx="162" cy="92" r="6" fill="#34435A" />
        <path d="M110 78 Q128 70 146 84 L144 100 H112 Z" fill="#D9A066" />
        <rect x="46" y="86" width="70" height="44" rx="8" fill="#A8E6A3" /><rect x="46" y="86" width="70" height="12" rx="6" fill="#6CCBFF" />
        <circle cx="80" cy="140" r="24" fill="none" stroke="#8A5A2B" strokeWidth="8" /><circle cx="80" cy="140" r="5" fill="#8A5A2B" />
        <path d="M104 122 H168" stroke="#8A5A2B" strokeWidth="7" strokeLinecap="round" />
        <path d="M40 122 L48 100 H60 L68 122 Z" fill="#E8A33D" />
      </S>
    case 'tractor':
      return <S>
        <rect x="44" y="84" width="74" height="52" rx="10" fill="#4CB963" />
        <rect x="66" y="50" width="46" height="40" rx="8" fill="#A8E6A3" /><rect x="76" y="58" width="30" height="22" rx="4" fill="#D6F2FF" />
        <rect x="118" y="100" width="48" height="16" rx="6" fill="#34435A" />
        <circle cx="80" cy="140" r="34" fill="#34435A" /><circle cx="80" cy="140" r="16" fill="#FFD66B" />
        <circle cx="150" cy="150" r="20" fill="#34435A" /><circle cx="150" cy="150" r="9" fill="#FFD66B" />
      </S>
    case 'hotair':
      return <S>
        <path d="M100 26 Q160 26 162 86 Q160 122 130 140 H70 Q40 122 38 86 Q40 26 100 26Z" fill="#FFB5CC" />
        <path d="M100 26 Q118 80 100 140 M100 26 Q82 80 100 140" stroke="#FFD66B" strokeWidth="10" fill="none" />
        <path d="M56 70 Q100 82 144 70 M46 108 Q100 122 154 108" stroke="#C5B3FF" strokeWidth="10" fill="none" />
        <path d="M74 140 L82 160 M126 140 L118 160" stroke="#8A5A2B" strokeWidth="4" />
        <rect x="80" y="158" width="40" height="24" rx="8" fill="#D9A066" />
      </S>
    case 'rocket':
      return <S>
        <ellipse cx="100" cy="92" rx="36" ry="62" fill="#FFFFFF" stroke="#D6DCE6" strokeWidth="3" />
        <path d="M100 30 Q124 50 136 92 H64 Q76 50 100 30 Z" fill="#F0524D" />
        <circle cx="100" cy="92" r="18" fill="#6CCBFF" stroke="#34435A" strokeWidth="4" />
        <path d="M64 104 L40 142 V152 L66 136 Z" fill="#F0524D" /><path d="M136 104 L160 142 V152 L134 136 Z" fill="#F0524D" />
        <path d="M84 152 Q100 190 116 152 Q100 164 84 152Z" fill="#FFD66B" />
      </S>
    case 'ferry':
      return <S>
        <path d="M20 116 H180 L166 158 H34 Z" fill="#3F7FD6" />
        <rect x="46" y="86" width="108" height="32" rx="6" fill="#FFFFFF" />
        <rect x="66" y="58" width="68" height="30" rx="6" fill="#FFD66B" />
        <circle cx="62" cy="102" r="6" fill="#6CCBFF" /><circle cx="86" cy="102" r="6" fill="#6CCBFF" /><circle cx="110" cy="102" r="6" fill="#6CCBFF" /><circle cx="134" cy="102" r="6" fill="#6CCBFF" />
        <circle cx="82" cy="74" r="6" fill="#6CCBFF" /><circle cx="100" cy="74" r="6" fill="#6CCBFF" /><circle cx="118" cy="74" r="6" fill="#6CCBFF" />
        <rect x="92" y="34" width="16" height="26" rx="5" fill="#F0524D" />
        <path d="M8 174 q14 -10 28 0 q14 10 28 0 q14 -10 28 0 q14 10 28 0 q14 -10 28 0 q14 10 28 0 q14 -10 28 0" stroke="#6CCBFF" strokeWidth="7" fill="none" strokeLinecap="round" />
      </S>
    case 'jetski':
      return <S>
        <path d="M30 128 Q40 108 80 108 H140 Q166 108 176 124 L168 144 H40 Z" fill="#F0524D" />
        <path d="M94 108 L108 80 H132 L144 108 Z" fill="#FFD66B" />
        <path d="M118 80 L136 66 H150" stroke="#34435A" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M64 112 Q84 96 106 112" stroke="#34435A" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M10 164 q14 -10 28 0 q14 10 28 0 q14 -10 28 0 q14 10 28 0 q14 -10 28 0 q14 10 28 0" stroke="#6CCBFF" strokeWidth="7" fill="none" strokeLinecap="round" />
      </S>
    case 'canoe':
      return <S>
        <path d="M18 122 Q100 160 182 122 Q100 146 18 122Z" fill="#D9A066" />
        <path d="M20 122 Q100 150 180 122 Q100 162 20 122Z" fill="#8A5A2B" />
        <circle cx="62" cy="118" r="14" fill="#FFD9B8" /><path d="M52 116 Q62 104 74 114" fill="#34435A" />
        <path d="M84 122 L140 70" stroke="#8A5A2B" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="150" cy="64" rx="16" ry="9" fill="#8A5A2B" transform="rotate(-42 150 64)" />
        <path d="M6 172 q14 -10 28 0 q14 10 28 0 q14 -10 28 0 q14 10 28 0 q14 -10 28 0 q14 10 28 0 q14 -10 28 0" stroke="#6CCBFF" strokeWidth="7" fill="none" strokeLinecap="round" />
      </S>
    default: return <S><circle cx="100" cy="100" r="60" fill="#6CCBFF" /></S>
  }
}

export function CategoryArt({ id }: { id: string }): JSX.Element {
  switch (id) {
    case 'animals': return <S><circle cx="100" cy="112" r="58" fill="#F7B267" /><path d="M50 70 L44 28 L84 52 Z M150 70 L156 28 L116 52 Z" fill="#F7B267" /><Eyes y={104} r={8} /><Smile y={130} w={12} /><path d="M96 122 h8 l-4 5 z" fill="#FF8FA8" /><Blush /></S>
    case 'vegetables': return <S><path d="M80 60 L58 24 Q84 34 96 56 Z M100 52 L100 18 Q118 38 110 58 Z M112 60 L142 34 Q132 62 116 68 Z" fill="#4CB963" /><path d="M72 74 Q100 52 128 74 Q124 132 100 180 Q76 132 72 74 Z" fill="#FF9A3D" /><path d="M86 96 h14 M104 116 h14 M90 136 h10" stroke="#F27A1A" strokeWidth="5" strokeLinecap="round" /></S>
    case 'transport': return <S><path d="M22 118 Q24 96 52 92 L74 62 Q82 52 96 52 L128 52 Q142 52 150 64 L168 92 Q186 96 186 114 V128 Q186 136 176 136 H28 Q20 136 20 128 Z" fill="#6CCBFF" /><path d="M86 62 L78 90 H102 V62 Z M112 62 V90 H144 L134 64 Q132 62 128 62 Z" fill="#D6F2FF" /><Wheel cx={62} cy={136} /><Wheel cx={148} cy={136} /></S>
    case 'alphabet': return <S><rect x="42" y="60" width="116" height="92" rx="22" fill="#FFE08A" /><path d="M86 132 L100 84 L114 132 M91 116 H109" stroke="#34435A" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx="140" cy="72" r="9" fill="#FFB5CC" /></S>
    case 'numbers': return <S><rect x="42" y="60" width="116" height="92" rx="22" fill="#A8D8E8" /><path d="M78 88 L88 80 V132 M112 84 Q132 78 132 100 Q132 118 112 118 Q98 118 100 104 M118 118 Q136 118 134 134" stroke="#34435A" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></S>
    case 'colors': return <S><circle cx="76" cy="104" r="34" fill="#F0524D" /><circle cx="112" cy="78" r="34" fill="#FFD66B" opacity=".92" /><circle cx="134" cy="118" r="34" fill="#6CCBFF" opacity=".92" /><circle cx="94" cy="134" r="30" fill="#7BC96F" opacity=".92" /></S>
    case 'seasons': return <S><circle cx="100" cy="100" r="60" fill="#B8E0E8" /><path d="M62 112 Q60 88 82 84 Q88 62 112 66 Q136 68 138 92 Q158 96 154 116 Q150 132 130 130 L74 130 Q58 128 62 112Z" fill="#FFFFFF" /><path d="M72 144 l8 12 M100 148 v14 M128 144 l-8 12" stroke="#6CCBFF" strokeWidth="6" strokeLinecap="round" /></S>
    case 'objects': return <S><rect x="52" y="86" width="96" height="66" rx="12" fill="#FFE4B5" /><rect x="62" y="96" width="76" height="46" rx="8" fill="#FFF8E7" /><path d="M70 60 Q74 34 100 34 Q126 34 130 60" stroke="#34435A" strokeWidth="7" fill="none" strokeLinecap="round" /><circle cx="86" cy="118" r="7" fill="#34435A" /><circle cx="114" cy="118" r="7" fill="#34435A" /><path d="M88 128 Q100 138 112 128" stroke="#34435A" strokeWidth="4" fill="none" strokeLinecap="round" /></S>
    default: return <S><circle cx="100" cy="66" r="38" fill="#FFD9B8" /><path d="M62 60 Q70 22 100 24 Q132 22 140 60 Q120 44 100 46 Q80 44 62 60Z" fill="#6B4423" /><Eyes x1={86} x2={114} y={66} r={5} /><Smile y={84} w={10} /><path d="M74 164 Q74 108 100 104 Q126 108 126 164 Z" fill="#6CCBFF" /><rect x="86" y="100" width="28" height="16" rx="8" fill="#FFD9B8" /></S>
  }
}

/* Karakter tubuh manusia utuh, posisi viewBox 0 0 240 400 */
export interface BodyPartSpec { id: string; cx: number; cy: number; r: number }

export function BodyCharacter({ highlight, onPick }: { highlight: string | null; onPick: (id: string) => void }) {
  const parts: (BodyPartSpec & { shape: ReactNode })[] = [
    { id: 'hair', cx: 120, cy: 52, r: 44, shape: <path d="M72 62 Q80 14 120 16 Q160 14 168 62 Q148 42 120 44 Q92 42 72 62Z" fill="#6B4423" /> },
    { id: 'head', cx: 96, cy: 70, r: 20, shape: <circle cx="120" cy="70" r="46" fill="#FFD9B8" /> },
    { id: 'ears', cx: 76, cy: 76, r: 12, shape: <><ellipse cx="74" cy="76" rx="8" ry="12" fill="#FFC9A3" /><ellipse cx="166" cy="76" rx="8" ry="12" fill="#FFC9A3" /></> },
    { id: 'eyes', cx: 120, cy: 70, r: 22, shape: <><circle cx="104" cy="70" r="7" fill="#34435A" /><circle cx="136" cy="70" r="7" fill="#34435A" /><circle cx="106" cy="68" r="2.5" fill="#fff" /><circle cx="138" cy="68" r="2.5" fill="#fff" /></> },
    { id: 'nose', cx: 120, cy: 84, r: 9, shape: <path d="M120 78 q-6 8 0 10 q6 -2 0 -10z" fill="#F2A97F" /> },
    { id: 'mouth', cx: 120, cy: 98, r: 14, shape: <path d="M104 96 Q120 112 136 96 Z" fill="#E9554E" /> },
    { id: 'teeth', cx: 120, cy: 98, r: 9, shape: <rect x="111" y="95" width="18" height="6" rx="2" fill="#FFFFFF" stroke="#DDD" strokeWidth="1" /> },
    { id: 'tongue', cx: 120, cy: 103, r: 6, shape: <ellipse cx="120" cy="103" rx="7" ry="4" fill="#FF8FA8" /> },
    { id: 'neck', cx: 120, cy: 124, r: 14, shape: <rect x="108" y="112" width="24" height="20" fill="#FFC9A3" /> },
    { id: 'shoulders', cx: 120, cy: 140, r: 18, shape: <path d="M66 164 Q70 132 120 130 Q170 132 174 164 Z" fill="#6CCBFF" /> },
    { id: 'tummy', cx: 120, cy: 196, r: 26, shape: <><rect x="80" y="150" width="80" height="86" rx="26" fill="#6CCBFF" /><rect x="88" y="170" width="64" height="54" rx="22" fill="#A8E6A3" /></> },
    { id: 'hands', cx: 120, cy: 226, r: 0, shape: <>
      <rect x="44" y="162" width="26" height="76" rx="13" fill="#FFD9B8" transform="rotate(14 57 200)" /><rect x="170" y="162" width="26" height="76" rx="13" fill="#FFD9B8" transform="rotate(-14 183 200)" />
      <circle cx="44" cy="244" r="17" fill="#FFD9B8" /><circle cx="196" cy="244" r="17" fill="#FFD9B8" /></> },
    { id: 'fingers', cx: 44, cy: 244, r: 12, shape: <><rect x="34" y="232" width="6" height="22" rx="3" fill="#FFC9A3" /><rect x="42" y="228" width="6" height="26" rx="3" fill="#FFC9A3" /><rect x="50" y="232" width="6" height="22" rx="3" fill="#FFC9A3" /><rect x="186" y="232" width="6" height="22" rx="3" fill="#FFC9A3" /><rect x="194" y="228" width="6" height="26" rx="3" fill="#FFC9A3" /><rect x="202" y="232" width="6" height="22" rx="3" fill="#FFC9A3" /></> },
    { id: 'legs', cx: 120, cy: 322, r: 0, shape: <>
      <rect x="90" y="236" width="24" height="124" rx="12" fill="#6CCBFF" /><rect x="126" y="236" width="24" height="124" rx="12" fill="#6CCBFF" />
      <ellipse cx="98" cy="372" rx="24" ry="12" fill="#FFD66B" /><ellipse cx="144" cy="372" rx="24" ry="12" fill="#FFD66B" /></> },
    { id: 'knees', cx: 100, cy: 316, r: 16, shape: <><circle cx="100" cy="316" r="12" fill="#FFC9A3" /><circle cx="140" cy="316" r="12" fill="#FFC9A3" /></> },
  ]
  const hitZones: Record<string, { x: number; y: number; w: number; h: number }> = {
    hair: { x: 66, y: 12, w: 108, h: 34 }, head: { x: 78, y: 46, w: 26, h: 26 },
    eyes: { x: 94, y: 60, w: 52, h: 20 }, nose: { x: 112, y: 76, w: 16, h: 14 },
    mouth: { x: 102, y: 90, w: 36, h: 14 }, teeth: { x: 110, y: 92, w: 20, h: 8 }, tongue: { x: 112, y: 99, w: 16, h: 8 },
    ears: { x: 62, y: 62, w: 18, h: 26 }, shoulders: { x: 66, y: 128, w: 108, h: 26 },
    neck: { x: 106, y: 112, w: 28, h: 20 }, tummy: { x: 86, y: 168, w: 68, h: 56 },
    hands: { x: 26, y: 232, w: 36, h: 34 }, fingers: { x: 28, y: 226, w: 34, h: 14 },
    knees: { x: 86, y: 302, w: 68, h: 28 }, legs: { x: 86, y: 336, w: 72, h: 48 },
  }
  return (
    <svg viewBox="0 0 240 400" width="100%" height="100%" role="img" aria-label="Karakter tubuh manusia">
      {parts.map(p => <g key={p.id} style={{ filter: highlight === p.id ? 'drop-shadow(0 0 8px #FFD66B)' : undefined }}>{p.shape}</g>)}
      {Object.entries(hitZones).map(([id, z]) => (
        <rect key={id} x={z.x} y={z.y} width={z.w} height={z.h} rx={Math.min(z.w, z.h) / 2}
          fill={highlight === id ? '#FFD66B' : 'transparent'} fillOpacity={highlight === id ? 0.45 : 0}
          stroke={highlight === id ? '#F2B93B' : 'transparent'} strokeWidth="3"
          style={{ cursor: 'pointer' }} onClick={() => onPick(id)} data-part={id} />
      ))}
    </svg>
  )
}

export function OrganArt({ id }: { id: string }): JSX.Element {
  switch (id) {
    case 'brain':
      return <S><path d="M100 40 Q140 32 150 66 Q176 78 166 110 Q172 142 140 152 Q126 172 100 160 Q74 172 60 152 Q28 142 34 110 Q24 78 50 66 Q60 32 100 40Z" fill="#FFB5CC" />
        <path d="M100 44 V158 M74 62 Q90 80 72 98 M126 62 Q110 80 128 98 M60 100 Q84 112 66 132 M140 100 Q116 112 134 132" stroke="#E58AA8" strokeWidth="5" fill="none" strokeLinecap="round" /></S>
    case 'heart':
      return <S><path d="M100 170 Q30 120 34 74 Q38 34 74 38 Q92 40 100 60 Q108 40 126 38 Q162 34 166 74 Q170 120 100 170Z" fill="#F0524D" /><path d="M100 64 V112 M100 84 L84 70 M100 92 L118 76" stroke="#FF9A94" strokeWidth="7" strokeLinecap="round" fill="none" /></S>
    case 'lungs':
      return <S><rect x="92" y="40" width="16" height="52" rx="8" fill="#B7D8F2" /><path d="M92 62 Q62 56 58 108 Q58 162 100 152 Q108 120 92 62Z" fill="#FF9FB8" /><path d="M108 62 Q138 56 142 108 Q142 162 100 152 Q92 120 108 62Z" fill="#FFB5CC" /><path d="M92 84 Q76 90 72 116 M108 84 Q124 90 128 116" stroke="#E58AA8" strokeWidth="4" fill="none" strokeLinecap="round" /></S>
    case 'stomach':
      return <S><path d="M74 44 Q96 48 98 72 Q128 52 148 86 Q168 124 138 154 Q104 180 72 152 Q46 126 58 92 Q66 76 72 60Z" fill="#FFC08A" /><path d="M84 82 Q108 96 96 118 Q88 134 110 144" stroke="#E8945A" strokeWidth="6" fill="none" strokeLinecap="round" /></S>
    case 'intestines':
      return <S><path d="M118 40 Q64 52 60 82 Q58 104 88 104 Q118 104 114 124 Q110 146 76 142 Q42 140 46 162" stroke="#FFB5CC" strokeWidth="14" fill="none" strokeLinecap="round" />
        <path d="M84 86 Q138 80 142 110 Q146 132 154 136 Q170 144 160 164 Q128 176 86 164 Q66 158 70 146" stroke="#FF9FB8" strokeWidth="12" fill="none" strokeLinecap="round" /></S>
    case 'kidneys':
      return <S><path d="M76 50 Q54 50 54 84 Q54 114 74 132 Q88 142 92 118 Q94 100 72 90 Q88 84 88 64 Q88 52 76 50Z" fill="#C5B3FF" />
        <path d="M124 50 Q146 50 146 84 Q146 114 126 132 Q112 142 108 118 Q106 100 128 90 Q112 84 112 64 Q112 52 124 50Z" fill="#C5B3FF" />
        <path d="M92 96 Q100 110 108 96" stroke="#F0524D" strokeWidth="5" fill="none" strokeLinecap="round" /></S>
    default: return <S><circle cx="100" cy="100" r="60" fill="#C5B3FF" /></S>
  }
}
