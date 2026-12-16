'use client'

import { m, useScroll, useTransform } from 'motion/react'

import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * Continuous living Zen scroll atmosphere (Emakimono):
 * layered watercolor washes, distant Serra ridges, delicate sumi-e branches,
 * cloud scrolls (kumo), and floating botanical elements that never collide with the top navbar.
 */
export function AmbientScrollCanvas() {
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()

  const sageOrbY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const earthOrbY = useTransform(scrollYProgress, [0, 1], ['8%', '-32%'])
  const mistShiftX = useTransform(scrollYProgress, [0, 0.5, 1], ['-5%', '7%', '-3%'])
  const branchY = useTransform(scrollYProgress, [0, 1], ['0px', '-110px'])
  const petalY = useTransform(scrollYProgress, [0, 1], ['0px', '180px'])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-washi"
    >
      {/* Drifting watercolor sage wash */}
      <m.div
        style={prefersReducedMotion ? undefined : { y: sageOrbY, x: mistShiftX }}
        className="absolute -top-20 -left-24 h-[64vh] w-[66vw] rounded-full bg-[radial-gradient(circle,rgba(141,162,118,0.2)_0%,rgba(206,228,182,0.08)_48%,transparent_75%)] blur-3xl"
      />

      {/* Drifting warm hinoki/earth wash */}
      <m.div
        style={prefersReducedMotion ? undefined : { y: earthOrbY }}
        className="absolute top-[36vh] -right-32 h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(circle,rgba(159,137,118,0.17)_0%,rgba(223,209,194,0.1)_45%,transparent_75%)] blur-3xl"
      />

      {/* Deep moss gentle lower glow */}
      <div className="absolute right-[12%] -bottom-36 h-[52vh] w-[64vw] rounded-full bg-[radial-gradient(circle,rgba(80,100,60,0.11)_0%,transparent_72%)] blur-3xl" />

      {/* Traditional Kumo (Japanese cloud scroll) left-mid */}
      <svg
        viewBox="0 0 420 140"
        fill="none"
        className="absolute top-[28vh] -left-16 w-80 opacity-[0.06] text-earth-600 sm:w-[420px]"
      >
        <path
          d="M10 88H145C175 88 190 70 170 55C150 40 120 48 108 48H260C295 48 310 28 286 16C262 4 215 14 175 14"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M35 112H245C278 112 296 96 276 84"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeDasharray="4 8"
        />
      </svg>

      {/* Delicate botanical branch lowered below navbar safe zone (never overlaps top nav links) */}
      <m.svg
        viewBox="0 0 560 760"
        fill="none"
        style={prefersReducedMotion ? undefined : { y: branchY }}
        className="absolute top-[26vh] right-[-10%] h-[68vh] w-auto opacity-[0.065] text-moss-700"
      >
        <path
          d="M520 40C455 135 398 240 348 355C315 435 275 510 212 605"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M428 185C370 178 320 194 275 220"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M378 292C430 298 480 286 528 264"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M332 398C272 392 222 414 178 446"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <ellipse
          cx="262"
          cy="226"
          rx="18"
          ry="5.5"
          transform="rotate(-24 262 226)"
          fill="currentColor"
        />
        <ellipse
          cx="306"
          cy="200"
          rx="15"
          ry="4.5"
          transform="rotate(-12 306 200)"
          fill="currentColor"
        />
        <ellipse
          cx="536"
          cy="258"
          rx="19"
          ry="5.5"
          transform="rotate(-18 536 258)"
          fill="currentColor"
        />
        <ellipse
          cx="168"
          cy="452"
          rx="20"
          ry="5.5"
          transform="rotate(-28 168 452)"
          fill="currentColor"
        />
      </m.svg>

      {/* Drifting subtle sakura / bamboo leaves */}
      <m.svg
        viewBox="0 0 1200 700"
        fill="none"
        style={prefersReducedMotion ? undefined : { y: petalY }}
        className="absolute top-[16vh] inset-x-0 h-[72vh] w-full opacity-[0.075] text-moss-600"
      >
        <ellipse
          cx="140"
          cy="180"
          rx="10"
          ry="3.5"
          transform="rotate(-32 140 180)"
          fill="currentColor"
        />
        <ellipse
          cx="320"
          cy="490"
          rx="8"
          ry="3"
          transform="rotate(24 320 490)"
          fill="currentColor"
        />
        <ellipse
          cx="890"
          cy="140"
          rx="9"
          ry="3"
          transform="rotate(-18 890 140)"
          fill="currentColor"
        />
        <ellipse
          cx="1040"
          cy="430"
          rx="11"
          ry="3.5"
          transform="rotate(35 1040 430)"
          fill="currentColor"
        />
        <ellipse
          cx="640"
          cy="590"
          rx="8"
          ry="2.8"
          transform="rotate(-12 640 590)"
          fill="currentColor"
        />
      </m.svg>

      {/* Distant Serra ridge ink contours */}
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        fill="none"
        className="absolute right-0 bottom-0 left-0 h-[24vh] w-full opacity-[0.06] text-moss-600"
      >
        <path
          d="M0 240C180 185 320 140 510 190C710 242 880 120 1090 155C1255 182 1365 130 1440 105V320H0V240Z"
          fill="currentColor"
        />
        <path
          d="M0 272C240 225 410 250 640 205C870 160 1080 235 1280 198C1360 184 1410 170 1440 162V320H0V272Z"
          fill="currentColor"
          opacity="0.65"
        />
      </svg>

      {/* Soft feathered Washi readability veil behind the top Navbar — zero hard cutoff edge */}
      <div className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-washi/90 via-washi/40 to-transparent" />
    </div>
  )
}
