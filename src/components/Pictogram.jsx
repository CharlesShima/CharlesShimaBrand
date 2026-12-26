import { useId } from 'react'

const SHAPES = {
  speaking: (
    <>
      <path d="M37 73c0-20 15-36 35-36s35 16 35 36v8H37z" fill="#5B2CB4" />
      <rect x="44" y="78" width="56" height="13" rx="6.5" fill="#F5A623" />
      <path d="M56 40c0-10 7-17 16-17s16 7 16 17v9H56z" fill="#f3e7d2" />
      <path d="M48 51c9 8 39 8 48 0" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  coaching: (
    <>
      <circle cx="55" cy="48" r="20" fill="#F5A623" />
      <circle cx="84" cy="66" r="22" fill="#5B2CB4" />
      <path d="M38 94c4-13 12-20 24-20 7 0 12 2 17 7" fill="none" stroke="#8a8792" strokeWidth="10" strokeLinecap="round" />
      <path d="M69 94c4-13 12-20 24-20 9 0 15 4 19 12" fill="none" stroke="#f3e7d2" strokeWidth="10" strokeLinecap="round" />
    </>
  ),
  stage: (
    <>
      <rect x="29" y="68" width="86" height="28" rx="8" fill="#5B2CB4" />
      <path d="M48 68V47h48v21" fill="#F5A623" />
      <circle cx="72" cy="42" r="15" fill="#f3e7d2" />
      <path d="M41 101h63" stroke="#8a8792" strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  topic: (
    <>
      <path d="M35 83c0-24 17-44 38-44s38 20 38 44v8H35z" fill="#5B2CB4" />
      <circle cx="73" cy="37" r="16" fill="#F5A623" />
      <path d="M57 53h32" stroke="#f3e7d2" strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  format: (
    <>
      <rect x="34" y="34" width="77" height="61" rx="15" fill="#5B2CB4" />
      <rect x="45" y="45" width="55" height="38" rx="9" fill="#f3e7d2" />
      <path d="m67 53 17 11-17 11z" fill="#F5A623" />
    </>
  ),
  venture: (
    <>
      <path d="M72 25 111 47v42L72 111 33 89V47z" fill="#5B2CB4" />
      <path d="m72 37 28 16v30L72 99 44 83V53z" fill="#F5A623" />
      <circle cx="72" cy="67" r="12" fill="#f3e7d2" />
    </>
  ),
}

export default function Pictogram({ kind = 'topic', className = '' }) {
  const shadowId = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return (
    <svg
      className={`pictogram${className ? ` ${className}` : ''}`}
      viewBox="0 0 144 128"
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="72" cy="108" rx="43" ry="8" fill="#1e1d22" opacity=".12" />
      <g filter={`url(#${shadowId})`}>{SHAPES[kind] || SHAPES.topic}</g>
      <defs>
        <filter id={shadowId} x="18" y="16" width="110" height="104" colorInterpolationFilters="sRGB">
          <feDropShadow dx="0" dy="5" stdDeviation="3" floodColor="#1e1d22" floodOpacity=".18" />
        </filter>
      </defs>
      <circle cx="105" cy="28" r="6" fill="#fff" opacity=".7" />
    </svg>
  )
}
