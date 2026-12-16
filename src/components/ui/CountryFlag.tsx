import type { ReactNode } from 'react'

export type FlagCode = 'BR' | 'GB' | 'ES' | 'JP' | 'CN' | 'KR'

interface CountryFlagProps {
  code: FlagCode
  label?: string
  size?: 'sm' | 'md'
  className?: string
}

const FLAG_SVGS: Record<FlagCode, ReactNode> = {
  BR: (
    <svg viewBox="0 0 640 480" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="480" fill="#009c3b" />
      <polygon points="320,44 584,240 320,436 56,240" fill="#ffdf00" />
      <circle cx="320" cy="240" r="102" fill="#002776" />
      <path
        d="M222 254a124 124 0 0 1 198-20"
        fill="none"
        stroke="#ffffff"
        strokeWidth="20"
        strokeLinecap="round"
      />
    </svg>
  ),
  GB: (
    <svg viewBox="0 0 640 480" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="480" fill="#012169" />
      <path d="M0 0L640 480M640 0L0 480" stroke="#ffffff" strokeWidth="84" />
      <path d="M0 0L640 480M640 0L0 480" stroke="#c8102e" strokeWidth="42" />
      <path d="M320 0V480M0 240H640" stroke="#ffffff" strokeWidth="128" />
      <path d="M320 0V480M0 240H640" stroke="#c8102e" strokeWidth="76" />
    </svg>
  ),
  ES: (
    <svg viewBox="0 0 640 480" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="120" y="0" fill="#aa151b" />
      <rect width="640" height="240" y="120" fill="#f1bf00" />
      <rect width="640" height="120" y="360" fill="#aa151b" />
      <rect x="164" y="192" width="52" height="96" rx="10" fill="#aa151b" opacity="0.85" />
    </svg>
  ),
  JP: (
    <svg viewBox="0 0 640 480" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="480" fill="#ffffff" />
      <circle cx="320" cy="240" r="144" fill="#bc002d" />
    </svg>
  ),
  CN: (
    <svg viewBox="0 0 640 480" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="480" fill="#de2910" />
      <polygon
        fill="#ffde00"
        points="128,64 146,118 202,118 156,151 174,204 128,171 82,204 100,151 54,118 110,118"
      />
      <circle cx="240" cy="72" r="15" fill="#ffde00" />
      <circle cx="276" cy="116" r="15" fill="#ffde00" />
      <circle cx="276" cy="172" r="15" fill="#ffde00" />
      <circle cx="240" cy="216" r="15" fill="#ffde00" />
    </svg>
  ),
  KR: (
    <svg viewBox="0 0 640 480" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="480" fill="#ffffff" />
      <g transform="translate(320 240)">
        <circle r="110" fill="#cd2e3a" />
        <path
          d="M-110 0a110 110 0 0 0 220 0a55 55 0 0 1 -110 0a55 55 0 0 0 -110 0Z"
          fill="#0047a0"
        />
      </g>
      <g stroke="#111111" strokeWidth="18" strokeLinecap="butt">
        <path d="M98 134L174 58M122 158L198 82M146 182L222 106" />
        <path d="M466 58L542 134M442 82L518 158M418 106L494 182" />
        <path d="M98 346L174 422M122 322L198 398M146 298L222 374" />
        <path d="M466 422L542 346M442 398L518 322M418 374L494 298" />
      </g>
    </svg>
  ),
}

export function CountryFlag({ code, label, size = 'sm', className = '' }: CountryFlagProps) {
  const sizeClass = size === 'sm' ? 'h-3 w-4 rounded-[2px]' : 'h-3.5 w-5 rounded-[3px]'

  return (
    <span
      title={label ?? code}
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden ring-1 ring-moss-950/12 ${sizeClass} ${className}`}
    >
      {FLAG_SVGS[code]}
    </span>
  )
}
