'use client'

import { ArrowUpRight, Compass, Footprints, Mountain, Pause, Play, RotateCcw } from 'lucide-react'
import { useEffect, useState } from 'react'

import { TrackedLink } from '@/components/ui/TrackedLink'
import {
  CAMINHADA_ELEVATION_AREA_D,
  CAMINHADA_ELEVATION_LINE_D,
  CAMINHADA_ELEVATION_SAMPLES,
  CAMINHADA_GOOGLE_MAPS_ROUTE_URL,
  CAMINHADA_LANDMARKS,
  CAMINHADA_ROUTE_META,
  CAMINHADA_ROUTE_POINTS,
  CAMINHADA_ROUTE_SVG_PATH,
} from '@/data/caminhadaRoute'
import { useI18n } from '@/i18n'

function interpolateRouteByMeters(targetM: number): { x: number; y: number } {
  const pts = CAMINHADA_ROUTE_POINTS
  if (pts.length === 0) return { x: 330, y: 64 }
  const first = pts[0]!
  const last = pts[pts.length - 1]!
  if (targetM <= first.m) return { x: first.x, y: first.y }
  if (targetM >= last.m) return { x: last.x, y: last.y }

  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i]!
    const b = pts[i + 1]!
    if (targetM >= a.m && targetM <= b.m) {
      const span = Math.max(b.m - a.m, 1)
      const ratio = (targetM - a.m) / span
      return {
        x: a.x + (b.x - a.x) * ratio,
        y: a.y + (b.y - a.y) * ratio,
      }
    }
  }
  return { x: last.x, y: last.y }
}

function interpolateElevationByMeters(targetM: number): { x: number; y: number; elev: number } {
  const samples = CAMINHADA_ELEVATION_SAMPLES
  if (samples.length === 0) return { x: 10, y: 18, elev: 919 }
  const first = samples[0]!
  const last = samples[samples.length - 1]!
  if (targetM <= first.m) return { x: first.x, y: first.y, elev: first.elev }
  if (targetM >= last.m) return { x: last.x, y: last.y, elev: last.elev }

  for (let i = 0; i < samples.length - 1; i++) {
    const a = samples[i]!
    const b = samples[i + 1]!
    if (targetM >= a.m && targetM <= b.m) {
      const span = Math.max(b.m - a.m, 1)
      const ratio = (targetM - a.m) / span
      return {
        x: a.x + (b.x - a.x) * ratio,
        y: a.y + (b.y - a.y) * ratio,
        elev: Math.round(a.elev + (b.elev - a.elev) * ratio),
      }
    }
  }
  return { x: last.x, y: last.y, elev: last.elev }
}

/**
 * Faithful 183-point real GPS animated route map + synchronized SRTM elevation profile
 * for the /caminhadas Hero (Caixa d'água → Templo Enkoji, Itapecerica da Serra - SP).
 * Speed is strictly proportional to real cumulative distance (`cumulative_m`).
 */
export function CaminhadaHeroArtwork() {
  const { dict, locale } = useI18n()
  const [walking, setWalking] = useState(true)
  const [progress, setProgress] = useState(0)

  const arrived = progress >= 0.999

  useEffect(() => {
    if (!walking) return

    let rafId = 0
    const durationMs = 9500 // single calm journey from Caixa d'água to Templo Enkoji
    const start = performance.now() - progress * durationMs

    const tick = (now: number) => {
      const next = Math.min((now - start) / durationMs, 1)
      setProgress(next)
      if (next >= 1) {
        setWalking(false)
        return
      }
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walking])

  const handleToggleRoute = () => {
    if (arrived) {
      setProgress(0)
      setWalking(true)
      return
    }
    setWalking((prev) => !prev)
  }

  const currentMeters = progress * CAMINHADA_ROUTE_META.totalMeters
  const walker = interpolateRouteByMeters(currentMeters)
  const elevSample = interpolateElevationByMeters(currentMeters)
  const formatDecimal = (val: number) =>
    locale === 'pt' || locale === 'es' ? val.toFixed(1).replace('.', ',') : val.toFixed(1)
  const kmDisplay = formatDecimal(currentMeters / 1000)
  const totalKmDisplay = `${formatDecimal(CAMINHADA_ROUTE_META.distanceKm)} km`

  const origin = CAMINHADA_LANDMARKS[0]!
  const destination = CAMINHADA_LANDMARKS[CAMINHADA_LANDMARKS.length - 1]!

  return (
    <div className="relative mx-auto flex w-full max-w-[500px] flex-col items-center">
      {/* Faithful Geographic Topographic Canvas */}
      <div className="relative w-full">
        {/* Soft feathered serra green-earth watercolor aura behind real GPS route */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-[3rem] bg-[radial-gradient(ellipse_78%_76%_at_50%_50%,rgba(206,228,182,0.34)_0%,rgba(243,236,228,0.28)_52%,transparent_80%)]"
        />

        <svg
          viewBox="0 0 460 520"
          fill="none"
          role="img"
          aria-label={dict.caminhadas.heroMap.svgAria}
          className="relative z-10 h-auto w-full overflow-visible"
        >
          {/* Subtle Topographic Elevation Contours of the Serra */}
          <path
            d="M30 165 C120 120, 210 150, 310 105 C370 78, 415 88, 445 72"
            stroke="#50643C"
            strokeOpacity="0.1"
            strokeWidth="1"
          />
          <path
            d="M22 255 C115 215, 195 255, 290 210 C360 176, 405 188, 448 168"
            stroke="#50643C"
            strokeOpacity="0.11"
            strokeWidth="1.1"
          />
          <path
            d="M20 355 C105 315, 198 345, 286 298 C355 262, 402 276, 445 252"
            stroke="#806C64"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
          <path
            d="M36 445 C118 415, 206 435, 305 395 C365 370, 412 375, 442 358"
            stroke="#50643C"
            strokeOpacity="0.1"
            strokeWidth="1"
            strokeDasharray="3 8"
          />

          {/* Subtle Forest Canopy Clusters along Estr. Joaquim Cardoso Filho & Vale dos Templos */}
          <g opacity="0.2" stroke="#50643C" strokeWidth="1.2" strokeLinecap="round">
            <path d="M168 310L174 295L180 310M174 310V317" />
            <path d="M150 326L156 312L162 326M156 326V333" />
            <path d="M278 332L284 318L290 332M284 332V339" />
            <path d="M96 420L103 404L110 420M103 420V428" />
            <path d="M174 446L180 432L186 446M180 446V453" />
          </g>

          {/* Subtle Temple Pond & Roof Silhouette next to Templo Enkoji (Bottom-Left) — illuminates green on arrival */}
          <g transform="translate(82, 442)" className="transition-all duration-700">
            {arrived && (
              <circle
                cx="22"
                cy="20"
                r="26"
                fill="#4E8B42"
                fillOpacity="0.16"
                className="transition-opacity duration-700"
              />
            )}
            <path
              d="M4 16C16 12 28 7 40 16Z"
              fill={arrived ? '#4E8B42' : 'none'}
              fillOpacity={arrived ? '0.28' : '0'}
              stroke={arrived ? '#3B7532' : '#425431'}
              strokeWidth={arrived ? '1.7' : '1.3'}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M10 16V28M34 16V28M6 28H38"
              stroke={arrived ? '#3B7532' : '#425431'}
              strokeWidth={arrived ? '1.7' : '1.3'}
              strokeLinecap="round"
            />
            {arrived && (
              <rect
                x="11"
                y="17"
                width="22"
                height="10.5"
                rx="1"
                fill="#4E8B42"
                fillOpacity="0.14"
              />
            )}
          </g>

          {/* Subtle Water Tower Silhouette next to Caixa d'água (Top-Right) */}
          <g
            transform="translate(346, 36)"
            stroke="#68564E"
            strokeWidth="1.3"
            strokeLinecap="round"
          >
            <rect x="6" y="4" width="18" height="13" rx="2.5" />
            <path d="M4 4H26M9 17L7 30M21 17L23 30M8 24H22" />
          </g>

          {/* Compass Rose (Top-Left) */}
          <g transform="translate(52, 54)" opacity="0.55">
            <circle cx="0" cy="0" r="18" stroke="#50643C" strokeWidth="0.9" strokeDasharray="2 4" />
            <path d="M0 -13V13M-13 0H13" stroke="#50643C" strokeWidth="0.8" />
            <path d="M0 -14L3 -6H-3Z" fill="#50643C" />
            <text
              x="0"
              y="-22"
              textAnchor="middle"
              className="fill-moss-700 text-[9px] font-semibold tracking-[0.16em]"
            >
              N
            </text>
          </g>

          {/* Faint Dashed Base of the EXACT 183-Point Real GPS Route */}
          <path
            d={CAMINHADA_ROUTE_SVG_PATH}
            stroke="#806C64"
            strokeOpacity="0.3"
            strokeWidth="2.4"
            strokeDasharray="4 6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Live Illuminated Moss-Green Exact GPS Route */}
          <path
            d={CAMINHADA_ROUTE_SVG_PATH}
            stroke="#50643C"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={100}
            strokeDasharray="100"
            strokeDashoffset={100 - progress * 100}
          />

          {/* Real Route Landmarks (Origin, Praça da Bandeira, Rotatória, Caminho do Turismo, Templo Enkoji) */}
          {CAMINHADA_LANDMARKS.map((lm) => {
            const isDestination = lm.id === destination.id
            const reached = isDestination ? arrived : progress >= lm.progress
            const isEndpoint = lm.id === origin.id || isDestination
            const labelX = lm.side === 'left' ? lm.x - 14 : lm.x + 14
            const anchor = lm.side === 'left' ? 'end' : 'start'
            const localizedLm = dict.caminhadas.heroMap.landmarks[lm.id]

            return (
              <g key={lm.id}>
                {isDestination && arrived && (
                  <>
                    <circle cx={lm.x} cy={lm.y} r="22" fill="#4E8B42" fillOpacity="0.14" />
                    <circle cx={lm.x} cy={lm.y} r="13" fill="#4E8B42" fillOpacity="0.24" />
                  </>
                )}
                <circle
                  cx={lm.x}
                  cy={lm.y}
                  r={isDestination && arrived ? 7.5 : isEndpoint ? 6.5 : 4}
                  fill={isDestination && arrived ? '#46823A' : reached ? '#50643C' : '#F5F2EA'}
                  stroke={
                    isDestination && arrived
                      ? '#F5F2EA'
                      : lm.id === origin.id
                        ? '#68564E'
                        : '#425431'
                  }
                  strokeWidth={isEndpoint ? 2.2 : 1.6}
                />
                <text
                  x={labelX}
                  y={lm.y - 2}
                  textAnchor={anchor}
                  className={`text-[10.5px] font-semibold tracking-[0.04em] transition-all duration-500 ${
                    isDestination && arrived
                      ? 'fill-[#2F6327] opacity-100'
                      : reached
                        ? 'fill-moss-900 opacity-100'
                        : 'fill-ink-muted opacity-75'
                  }`}
                >
                  {localizedLm?.label ?? lm.label}
                </text>
                <text
                  x={labelX}
                  y={lm.y + 11}
                  textAnchor={anchor}
                  className={`text-[9px] tracking-[0.04em] transition-colors duration-500 ${
                    isDestination && arrived ? 'fill-[#3D7234] font-medium' : 'fill-ink-muted'
                  }`}
                >
                  {isDestination && arrived
                    ? dict.caminhadas.heroMap.arrivedSub
                    : (localizedLm?.sub ?? lm.sub)}
                </text>
              </g>
            )
          })}

          {/* Animated Walker Halo & Position Dot (fades into illuminated green Temple node on arrival) */}
          {!arrived && (
            <>
              <circle cx={walker.x} cy={walker.y} r="14" fill="#50643C" fillOpacity="0.18" />
              <circle
                cx={walker.x}
                cy={walker.y}
                r="5.5"
                fill="#425431"
                stroke="#F5F2EA"
                strokeWidth="2.2"
              />
            </>
          )}
        </svg>
      </div>

      {/* Synchronized Real SRTM Elevation Profile Sparkline + Telemetry */}
      <div className="mt-1 w-full max-w-[420px] space-y-2.5">
        <div className="flex items-center justify-between text-[11px] text-ink-muted">
          <span className="inline-flex items-center gap-1.5 font-sans font-semibold tabular-nums text-moss-800">
            <Footprints className="h-3.5 w-3.5 text-moss-600" aria-hidden="true" />
            <span>
              {kmDisplay} / {totalKmDisplay}
            </span>
          </span>

          <span className="inline-flex items-center gap-1.5 font-sans font-medium tabular-nums text-earth-700">
            <Mountain className="h-3.5 w-3.5 text-earth-600" aria-hidden="true" />
            <span>{elevSample.elev} m</span>
            <span className="text-ink-muted">
              (↑{CAMINHADA_ROUTE_META.ascentM}m · ↓{CAMINHADA_ROUTE_META.descentM}m)
            </span>
          </span>
        </div>

        {/* Real SRTM Elevation Profile Curve */}
        <div className="relative rounded-2xl bg-washi-warm/70 px-3 pt-2 pb-1.5 ring-1 ring-moss-500/10">
          <svg
            viewBox="4 10 352 62"
            fill="none"
            aria-label={dict.caminhadas.heroMap.elevSvgAria}
            className="h-auto w-full overflow-visible"
          >
            <defs>
              <linearGradient id="caminhadaElevGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#50643C" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#50643C" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <path d={CAMINHADA_ELEVATION_AREA_D} fill="url(#caminhadaElevGrad)" />
            <path
              d={CAMINHADA_ELEVATION_LINE_D}
              stroke="#50643C"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1={elevSample.x}
              y1={elevSample.y}
              x2={elevSample.x}
              y2="70"
              stroke="#68564E"
              strokeOpacity="0.35"
              strokeDasharray="2 3"
            />
            <circle
              cx={elevSample.x}
              cy={elevSample.y}
              r={arrived ? '4.8' : '4'}
              fill={arrived ? '#46823A' : '#425431'}
              stroke="#F5F2EA"
              strokeWidth="1.8"
            />
          </svg>
        </div>

        {/* Controls + Official Google Maps Walking Route Link */}
        <div className="flex items-center justify-between gap-2 pt-0.5 text-[10.5px] sm:text-[11px]">
          <button
            type="button"
            onClick={handleToggleRoute}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 font-medium tracking-[0.1em] uppercase transition sm:px-3.5 sm:tracking-[0.12em] ${
              arrived
                ? 'bg-[#46823A]/15 text-[#2F6327] hover:bg-[#46823A] hover:text-washi'
                : 'bg-moss-500/12 text-moss-800 hover:bg-moss-600 hover:text-washi'
            }`}
          >
            {arrived ? (
              <>
                <RotateCcw className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{dict.caminhadas.heroMap.replayBtn}</span>
              </>
            ) : walking ? (
              <>
                <Pause className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{dict.caminhadas.heroMap.pauseBtn}</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{dict.caminhadas.heroMap.resumeBtn}</span>
              </>
            )}
          </button>

          <TrackedLink
            href={CAMINHADA_GOOGLE_MAPS_ROUTE_URL}
            analyticsKey="caminhadas.hero.google_route"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-medium tracking-[0.08em] text-moss-700 uppercase transition hover:text-moss-900 sm:gap-1.5 sm:tracking-[0.1em]"
          >
            <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{dict.caminhadas.heroMap.googleMapsLink}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </TrackedLink>
        </div>
      </div>
    </div>
  )
}
