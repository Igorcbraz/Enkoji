'use client'

import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react'
import { m } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'

import { useI18n } from '@/i18n'

type BreathPhase = 'idle' | 'inhale' | 'hold' | 'exhale' | 'complete'

const TOTAL_SESSION_SECONDS = 60 // Exact 1-minute guided stillness (5 cycles x 12s)

interface PhaseVisual {
  whisper: string
  duration: number
  haloScale: number
  rippleScale: number
  postureY: number
}

const PHASES: Record<BreathPhase, PhaseVisual> = {
  idle: {
    whisper: 'Um minuto de silêncio',
    duration: 1.2,
    haloScale: 0.9,
    rippleScale: 0.85,
    postureY: 0,
  },
  inhale: {
    whisper: 'Inspire',
    duration: 4,
    haloScale: 1.15,
    rippleScale: 1.24,
    postureY: -5,
  },
  hold: {
    whisper: 'Silêncio',
    duration: 2,
    haloScale: 1.17,
    rippleScale: 1.26,
    postureY: -5,
  },
  exhale: {
    whisper: 'Expire',
    duration: 6,
    haloScale: 0.86,
    rippleScale: 0.8,
    postureY: 2,
  },
  complete: {
    whisper: 'Silêncio concluído',
    duration: 1.4,
    haloScale: 1.04,
    rippleScale: 1.06,
    postureY: 0,
  },
}

function getPhaseFromElapsed(elapsedSeconds: number): {
  phase: Exclude<BreathPhase, 'idle' | 'complete'>
  phaseRemaining: number
} {
  const cyclePos = elapsedSeconds % 12
  if (cyclePos < 4) {
    return { phase: 'inhale', phaseRemaining: 4 - cyclePos }
  }
  if (cyclePos < 6) {
    return { phase: 'hold', phaseRemaining: 6 - cyclePos }
  }
  return { phase: 'exhale', phaseRemaining: 12 - cyclePos }
}

const PROGRESS_RADIUS = 152
const PROGRESS_CIRCUMFERENCE = 2 * Math.PI * PROGRESS_RADIUS

export function ZazenBreathWidget() {
  const { dict } = useI18n()
  const [isRunning, setIsRunning] = useState(false)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const audioCtxRef = useRef<AudioContext | null>(null)

  const playSingingBowl = useCallback(() => {
    if (!soundEnabled || typeof window === 'undefined') return

    try {
      const AudioCtx = window.AudioContext
      if (!AudioCtx) return

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx()
      }

      const ctx = audioCtxRef.current
      if (ctx.state === 'suspended') {
        void ctx.resume()
      }

      const now = ctx.currentTime
      const masterGain = ctx.createGain()
      masterGain.gain.setValueAtTime(0.0001, now)
      masterGain.gain.exponentialRampToValueAtTime(0.075, now + 0.04)
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.8)
      masterGain.connect(ctx.destination)

      for (const partial of [
        { freq: 396, gain: 0.65 },
        { freq: 792.8, gain: 0.25 },
        { freq: 1188.5, gain: 0.1 },
      ]) {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(partial.freq, now)
        gain.gain.setValueAtTime(partial.gain, now)
        osc.connect(gain)
        gain.connect(masterGain)
        osc.start(now)
        osc.stop(now + 3.9)
      }
    } catch {
      // Ignore autoplay restrictions
    }
  }, [soundEnabled])

  useEffect(() => {
    if (!isRunning) return

    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1
        if (next >= TOTAL_SESSION_SECONDS) {
          setIsRunning(false)
          playSingingBowl()
          return TOTAL_SESSION_SECONDS
        }
        if (next % 12 === 0) {
          playSingingBowl()
        }
        return next
      })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [isRunning, playSingingBowl])

  useEffect(() => {
    return () => {
      void audioCtxRef.current?.close()
    }
  }, [])

  const isComplete = elapsedSeconds >= TOTAL_SESSION_SECONDS
  const isIdle = elapsedSeconds === 0 && !isRunning
  const remainingTotal = Math.max(0, TOTAL_SESSION_SECONDS - elapsedSeconds)

  let phase: BreathPhase = 'idle'
  let phaseSecondsLeft = 0

  if (isComplete) {
    phase = 'complete'
  } else if (!isIdle) {
    const derived = getPhaseFromElapsed(elapsedSeconds)
    phase = derived.phase
    phaseSecondsLeft = derived.phaseRemaining
  }

  const handleToggle = () => {
    if (isComplete) {
      setElapsedSeconds(0)
      setIsRunning(true)
      playSingingBowl()
      return
    }

    if (!isRunning) {
      if (elapsedSeconds === 0) {
        playSingingBowl()
      }
      setIsRunning(true)
      return
    }

    setIsRunning(false)
  }

  const handleReset = () => {
    setIsRunning(false)
    setElapsedSeconds(0)
  }

  const active = PHASES[phase]
  const progressRatio = elapsedSeconds / TOTAL_SESSION_SECONDS
  const progressDashOffset = PROGRESS_CIRCUMFERENCE * (1 - progressRatio)
  const formattedClock = `0:${String(remainingTotal).padStart(2, '0')}`

  return (
    <div className="relative mx-auto flex w-full flex-col items-center justify-center">
      {/* Visual Breath Stage — Finite 60-second Guided Session */}
      <div className="relative flex h-[340px] w-[340px] items-center justify-center sm:h-[410px] sm:w-[410px]">
        {/* Expanding watercolor sage bloom */}
        <m.div
          aria-hidden="true"
          animate={{
            scale: active.rippleScale,
            opacity:
              phase === 'complete'
                ? 0.45
                : phase === 'hold'
                  ? 0.5
                  : phase === 'inhale'
                    ? 0.42
                    : 0.2,
          }}
          transition={{ duration: active.duration, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(141,162,118,0.45)_0%,rgba(206,228,182,0.22)_48%,transparent_72%)] blur-2xl"
        />

        <svg viewBox="0 0 360 360" className="relative z-10 h-full w-full overflow-visible">
          {/* Outer subtle track */}
          <circle
            cx="180"
            cy="180"
            r={PROGRESS_RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="3 8"
            className="text-moss-500/25"
          />

          {/* 1-Minute Finite Progress Arc */}
          <circle
            cx="180"
            cy="180"
            r={PROGRESS_RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray={PROGRESS_CIRCUMFERENCE}
            strokeDashoffset={progressDashOffset}
            transform="rotate(-90 180 180)"
            className="text-moss-600 transition-[stroke-dashoffset] duration-1000 ease-linear"
          />

          {/* Breathing Enso halo */}
          <m.path
            d="M 278 106 A 122 122 0 1 0 302 204"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.4"
            strokeLinecap="round"
            className="text-moss-500/70"
            animate={{
              scale: active.haloScale,
              opacity: phase === 'idle' ? 0.45 : 0.9,
            }}
            transition={{ duration: active.duration, ease: [0.4, 0, 0.2, 1] }}
            style={{ originX: '180px', originY: '180px' }}
          />

          {/* Flowing Breath Guide Curves */}
          <m.path
            d="M 134 224 C 118 190 120 148 148 122"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="text-moss-500/65"
            animate={{
              pathLength: phase === 'inhale' || phase === 'hold' ? 1 : 0.25,
              opacity: phase === 'idle' || phase === 'complete' ? 0.2 : 0.78,
            }}
            transition={{ duration: active.duration, ease: 'easeInOut' }}
          />
          <m.path
            d="M 226 224 C 242 190 240 148 212 122"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="text-moss-500/65"
            animate={{
              pathLength: phase === 'inhale' || phase === 'hold' ? 1 : 0.25,
              opacity: phase === 'idle' || phase === 'complete' ? 0.2 : 0.78,
            }}
            transition={{ duration: active.duration, ease: 'easeInOut' }}
          />

          {/* Inner diaphragm glow */}
          <m.circle
            cx="180"
            cy="192"
            r="26"
            className="fill-earth-300/45"
            animate={{
              scale: phase === 'inhale' || phase === 'hold' ? 1.45 : 0.8,
              opacity: phase === 'idle' ? 0.3 : 0.75,
            }}
            transition={{ duration: active.duration, ease: [0.4, 0, 0.2, 1] }}
            style={{ originX: '180px', originY: '192px' }}
          />

          {/* Minimalist Sumi-e Seated Zazen Silhouette */}
          <m.g
            animate={{ y: active.postureY }}
            transition={{ duration: active.duration, ease: [0.4, 0, 0.2, 1] }}
            className="text-moss-800"
          >
            <circle cx="180" cy="126" r="17" fill="currentColor" opacity="0.88" />
            <path
              d="M 152 162 C 156 146 168 144 180 144 C 192 144 204 146 208 162 L 218 212 C 219 218 214 222 208 222 L 152 222 C 146 222 141 218 142 212 Z"
              fill="currentColor"
              opacity="0.86"
            />
            <path
              d="M 122 238 C 122 222 144 214 180 214 C 216 214 238 222 238 238 C 238 248 224 252 180 252 C 136 252 122 248 122 238 Z"
              fill="currentColor"
              opacity="0.82"
            />
            <ellipse cx="180" cy="216" rx="14" ry="7" className="fill-washi/90" />
            <ellipse cx="180" cy="256" rx="68" ry="6" className="fill-earth-500/25" />
          </m.g>
        </svg>
      </div>

      {/* Whisper cue + 1-minute countdown + organic controls */}
      <div className="mt-2 flex flex-col items-center gap-4">
        <div className="flex flex-col items-center gap-1 text-center" aria-live="polite">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-3xl font-light italic text-moss-800 sm:text-4xl">
              {dict.buddhism.breath[phase]}
            </span>
            {phaseSecondsLeft > 0 ? (
              <span className="text-sm font-light text-earth-500 tabular-nums">
                {phaseSecondsLeft}s
              </span>
            ) : null}
          </div>
          <span className="text-[11px] tracking-[0.2em] text-ink-muted tabular-nums uppercase">
            {isComplete
              ? dict.buddhism.breath.completeClock
              : `${formattedClock} ${dict.buddhism.breath.remainingSuffix}`}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleToggle}
            data-cursor="ZAZEN"
            className="inline-flex h-12 cursor-pointer items-center gap-3 rounded-full bg-moss-600 px-7 text-xs font-medium tracking-[0.18em] text-washi uppercase shadow-[0_14px_34px_rgba(80,100,60,0.22)] transition duration-300 hover:-translate-y-0.5 hover:bg-moss-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss-600"
          >
            {isComplete ? (
              <>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{dict.buddhism.breath.repeatBtn}</span>
              </>
            ) : isRunning ? (
              <>
                <Pause className="h-4 w-4" aria-hidden="true" />
                <span>{dict.buddhism.breath.pauseBtn}</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>
                  {elapsedSeconds === 0
                    ? dict.buddhism.breath.startBtn
                    : dict.buddhism.breath.resumeBtn}
                </span>
              </>
            )}
          </button>

          {elapsedSeconds > 0 && !isComplete ? (
            <button
              type="button"
              onClick={handleReset}
              aria-label={dict.buddhism.breath.ariaReset}
              className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-moss-500/10 text-moss-700 transition hover:bg-moss-500/20"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            aria-pressed={soundEnabled}
            aria-label={
              soundEnabled ? dict.buddhism.breath.ariaMuteBell : dict.buddhism.breath.ariaEnableBell
            }
            className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-moss-500/10 text-moss-700 transition hover:bg-moss-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss-600"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
