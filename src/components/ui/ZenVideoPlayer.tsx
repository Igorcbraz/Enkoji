'use client'

import { Check, Maximize2, Minimize2, Pause, Play, Settings2, Volume2, VolumeX } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import Image, { type StaticImageData } from 'next/image'
import { useCallback, useEffect, useId, useRef, useState } from 'react'

import { useI18n } from '@/i18n'

interface YTPlayer {
  playVideo: () => void
  pauseVideo: () => void
  mute: () => void
  unMute: () => void
  isMuted: () => boolean
  getCurrentTime: () => number
  getDuration: () => number
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void
  getAvailableQualityLevels?: () => string[]
  getPlaybackQuality?: () => string
  setPlaybackQuality?: (quality: string) => void
  setPlaybackQualityRange?: (minQuality: string, maxQuality?: string) => void
  getIframe?: () => HTMLIFrameElement
  destroy: () => void
}

interface YTNamespace {
  Player: new (
    elementId: string | HTMLElement,
    options: {
      width?: string | number
      height?: string | number
      videoId: string
      playerVars?: Record<string, string | number>
      events?: {
        onReady?: (event: { target: YTPlayer }) => void
        onStateChange?: (event: { data: number; target: YTPlayer }) => void
      }
    }
  ) => YTPlayer
}

declare global {
  interface Window {
    YT?: YTNamespace
    onYouTubeIframeAPIReady?: () => void
  }
}

const QUALITY_LABELS: Record<string, string> = {
  highres: '4K / Máx',
  hd2160: '2160p',
  hd1440: '1440p',
  hd1080: '1080p HD',
  hd720: '720p HD',
  large: '480p',
  medium: '360p',
  default: 'Automática (HD)',
}

const PREFERRED_QUALITY_ORDER = ['hd1080', 'hd720', 'hd1440', 'highres', 'large', 'medium']

let ytApiPromise: Promise<YTNamespace> | null = null

function loadYouTubeIframeAPI(): Promise<YTNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('No window'))
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT)
  }
  if (ytApiPromise) return ytApiPromise

  ytApiPromise = new Promise<YTNamespace>((resolve) => {
    const existingReady = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      existingReady?.()
      if (window.YT) resolve(window.YT)
    }

    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const script = document.createElement('script')
      script.src = 'https://www.youtube.com/iframe_api'
      script.async = true
      document.head.appendChild(script)
    }
  })

  return ytApiPromise
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const total = Math.floor(seconds)
  const mins = Math.floor(total / 60)
  const secs = total % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

function applyBestQuality(player: YTPlayer, preferred?: string): string {
  const levels = player.getAvailableQualityLevels?.() ?? []
  const target =
    preferred && (levels.length === 0 || levels.includes(preferred))
      ? preferred
      : (PREFERRED_QUALITY_ORDER.find((q) => levels.includes(q)) ?? 'hd1080')

  try {
    player.setPlaybackQualityRange?.(target, target)
    player.setPlaybackQuality?.(target)
  } catch {
    // ignore if player restricts quality override
  }

  return target
}

export interface ZenVideoPlayerProps {
  /**
   * Optional local MP4/WebM path (e.g. "/videos/enkoji-mobile.mp4").
   * Plays natively in HTML5 <video> with 100% custom Zen controls; if unavailable (404),
   * falls back automatically to `youtubeId`.
   */
  localVideoSrc?: string
  youtubeId: string
  startSeconds?: number
  poster: StaticImageData
  posterAlt: string
  ctaTitle: string
  ctaSubtitle: string
  badgeText?: string
  aspectClass?: string
  playingAspectClass?: string
  localPlayingAspectClass?: string
  sizes?: string
}

/**
 * Custom-controlled Zen Video Player supporting both local HTML5 MP4 videos and YouTube IFrame API (`controls=0`).
 * Never wraps its iframe inside CSS transforms or backdrop-filters so Chromium mobile renders 100% full-bleed.
 */
export function ZenVideoPlayer({
  localVideoSrc,
  youtubeId,
  startSeconds = 0,
  poster,
  posterAlt,
  ctaTitle,
  ctaSubtitle,
  badgeText,
  aspectClass = 'aspect-video',
  playingAspectClass,
  localPlayingAspectClass,
  sizes = '(max-width: 1024px) 94vw, 82vw',
}: ZenVideoPlayerProps) {
  const { dict } = useI18n()
  const rawId = useId()
  const mountId = `zen-yt-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`

  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const playerRef = useRef<YTPlayer | null>(null)
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const qualityMenuOpenRef = useRef(false)

  const [started, setStarted] = useState(false)
  const [localFailed, setLocalFailed] = useState(!localVideoSrc)
  const [ready, setReady] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [controlsVisible, setControlsVisible] = useState(true)
  const [qualityMenuOpen, setQualityMenuOpen] = useState(false)
  const [availableQualities, setAvailableQualities] = useState<string[]>([
    'hd1080',
    'hd720',
    'large',
    'default',
  ])
  const [currentQuality, setCurrentQuality] = useState<string>('hd1080')
  const [currentTime, setCurrentTime] = useState(startSeconds)
  const [duration, setDuration] = useState(0)

  const useLocal = Boolean(localVideoSrc) && !localFailed

  useEffect(() => {
    qualityMenuOpenRef.current = qualityMenuOpen
  }, [qualityMenuOpen])

  const scheduleHideControls = useCallback(() => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
    setControlsVisible(true)
    hideTimerRef.current = setTimeout(() => {
      if (!qualityMenuOpenRef.current) {
        setControlsVisible(false)
      }
    }, 2000)
  }, [])

  // Start local HTML5 video when `useLocal` is active
  useEffect(() => {
    if (!started || !useLocal) return
    const videoEl = videoRef.current
    if (!videoEl) return

    const onLoaded = () => {
      setReady(true)
      setDuration(videoEl.duration || 0)
      videoEl
        .play()
        .then(() => {
          setIsPlaying(true)
          scheduleHideControls()
        })
        .catch(() => {
          setIsPlaying(false)
        })
    }

    const onTimeUpdate = () => {
      setCurrentTime(videoEl.currentTime || 0)
      if (videoEl.duration) setDuration(videoEl.duration)
    }

    const onEnded = () => {
      setIsPlaying(false)
      setControlsVisible(true)
    }

    const onError = () => {
      setLocalFailed(true)
      setReady(false)
    }

    videoEl.addEventListener('loadedmetadata', onLoaded)
    videoEl.addEventListener('timeupdate', onTimeUpdate)
    videoEl.addEventListener('ended', onEnded)
    videoEl.addEventListener('error', onError)

    return () => {
      videoEl.removeEventListener('loadedmetadata', onLoaded)
      videoEl.removeEventListener('timeupdate', onTimeUpdate)
      videoEl.removeEventListener('ended', onEnded)
      videoEl.removeEventListener('error', onError)
    }
  }, [started, useLocal, scheduleHideControls])

  // Mount YouTube player lazily when not using local video
  useEffect(() => {
    if (!started || useLocal) return

    let cancelled = false

    loadYouTubeIframeAPI()
      .then((YT) => {
        if (cancelled) return

        const player = new YT.Player(mountId, {
          width: '100%',
          height: '100%',
          videoId: youtubeId,
          playerVars: {
            autoplay: 1,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            start: startSeconds,
            vq: 'hd1080',
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (cancelled) return
              playerRef.current = event.target

              const iframeEl = event.target.getIframe?.()
              if (iframeEl) {
                iframeEl.style.position = 'absolute'
                iframeEl.style.inset = '0'
                iframeEl.style.width = '100%'
                iframeEl.style.height = '100%'
                iframeEl.removeAttribute('width')
                iframeEl.removeAttribute('height')
              }

              setReady(true)
              setDuration(event.target.getDuration() || 0)

              const best = applyBestQuality(event.target)
              setCurrentQuality(best)

              const levels = event.target.getAvailableQualityLevels?.() ?? []
              if (levels.length > 0) {
                const filtered = levels.filter((q) => q in QUALITY_LABELS)
                if (filtered.length > 0) setAvailableQualities(filtered)
              }

              event.target.playVideo()
              setIsPlaying(true)
              scheduleHideControls()
            },
            onStateChange: (event) => {
              if (cancelled) return
              if (event.data === 1) {
                setIsPlaying(true)
                setDuration(event.target.getDuration() || 0)

                const levels = event.target.getAvailableQualityLevels?.() ?? []
                if (levels.length > 0) {
                  const filtered = levels.filter((q) => q in QUALITY_LABELS)
                  if (filtered.length > 0) setAvailableQualities(filtered)
                }

                const actual = event.target.getPlaybackQuality?.()
                if (actual && (actual === 'small' || actual === 'tiny' || actual === 'medium')) {
                  applyBestQuality(event.target)
                }

                scheduleHideControls()
              } else if (event.data === 2) {
                setIsPlaying(false)
                setControlsVisible(true)
                if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
              } else if (event.data === 0) {
                setIsPlaying(false)
                setControlsVisible(true)
              }
            },
          },
        })

        playerRef.current = player
      })
      .catch(() => {
        // ignore API load error
      })

    return () => {
      cancelled = true
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
      try {
        playerRef.current?.destroy()
      } catch {
        // ignore destroy errors
      }
      playerRef.current = null
    }
  }, [started, useLocal, mountId, youtubeId, startSeconds, scheduleHideControls])

  // Poll playback progress while playing YouTube
  useEffect(() => {
    if (!ready || !isPlaying || useLocal) return

    const id = window.setInterval(() => {
      const p = playerRef.current
      if (!p) return
      const cur = p.getCurrentTime?.() ?? 0
      const dur = p.getDuration?.() ?? 0
      setCurrentTime(cur)
      if (dur > 0) setDuration(dur)
    }, 250)

    return () => window.clearInterval(id)
  }, [ready, isPlaying, useLocal])

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  const togglePlay = useCallback(() => {
    setQualityMenuOpen(false)
    if (useLocal) {
      const v = videoRef.current
      if (!v) return
      if (isPlaying) {
        v.pause()
        setIsPlaying(false)
        setControlsVisible(true)
      } else {
        void v.play()
        setIsPlaying(true)
        scheduleHideControls()
      }
      return
    }

    const p = playerRef.current
    if (!p) return
    if (isPlaying) {
      p.pauseVideo()
      setIsPlaying(false)
      setControlsVisible(true)
    } else {
      p.playVideo()
      setIsPlaying(true)
      scheduleHideControls()
    }
  }, [isPlaying, scheduleHideControls, useLocal])

  const handleSurfaceClick = useCallback(() => {
    if (qualityMenuOpen) {
      setQualityMenuOpen(false)
      return
    }
    const isTouch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
    if (isTouch) {
      if (!controlsVisible) {
        scheduleHideControls()
      } else {
        setControlsVisible(false)
      }
      return
    }
    togglePlay()
  }, [controlsVisible, qualityMenuOpen, scheduleHideControls, togglePlay])

  const toggleMute = useCallback(() => {
    if (useLocal) {
      const v = videoRef.current
      if (!v) return
      v.muted = !v.muted
      setIsMuted(v.muted)
      scheduleHideControls()
      return
    }

    const p = playerRef.current
    if (!p) return
    if (isMuted) {
      p.unMute()
      setIsMuted(false)
    } else {
      p.mute()
      setIsMuted(true)
    }
    scheduleHideControls()
  }, [isMuted, scheduleHideControls, useLocal])

  const handleQualityChange = useCallback(
    (quality: string) => {
      const p = playerRef.current
      if (!p) return
      const cur = p.getCurrentTime?.() ?? currentTime
      applyBestQuality(p, quality)
      try {
        p.seekTo(cur, true)
      } catch {
        // ignore
      }
      setCurrentQuality(quality)
      setQualityMenuOpen(false)
      scheduleHideControls()
    },
    [currentTime, scheduleHideControls]
  )

  const handleSeek = useCallback(
    (ratio: number) => {
      if (duration <= 0) return
      const nextTime = Math.max(0, Math.min(duration, ratio * duration))
      if (useLocal) {
        const v = videoRef.current
        if (v) v.currentTime = nextTime
      } else {
        playerRef.current?.seekTo(nextTime, true)
      }
      setCurrentTime(nextTime)
      scheduleHideControls()
    },
    [duration, scheduleHideControls, useLocal]
  )

  const toggleFullscreen = useCallback(async () => {
    const el = containerRef.current
    if (!el) return
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch {
      // ignore fullscreen denial
    }
  }, [])

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0
  const activeAspectClass = started
    ? useLocal
      ? (localPlayingAspectClass ?? aspectClass)
      : (playingAspectClass ?? aspectClass)
    : aspectClass

  return (
    <div
      ref={containerRef}
      onMouseMove={() => {
        if (started && isPlaying) scheduleHideControls()
      }}
      onMouseLeave={() => {
        if (started && isPlaying && !qualityMenuOpen) {
          if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
          setControlsVisible(false)
        }
      }}
      className={`group/player relative w-full overflow-hidden bg-moss-950 select-none ${activeAspectClass}`}
    >
      {/* Native HTML5 Local Video OR Full-bleed YouTube IFrame Mount Target */}
      {started ? (
        useLocal && localVideoSrc ? (
          <video
            ref={videoRef}
            src={localVideoSrc}
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="zen-video-embed pointer-events-none absolute inset-0 h-full w-full">
            <div id={mountId} className="h-full w-full" />
          </div>
        )
      ) : null}

      {/* Poster Layer before playback starts */}
      {!started || !ready ? (
        <div className="absolute inset-0 z-10">
          <Image
            src={poster}
            alt={posterAlt}
            placeholder="blur"
            sizes={sizes}
            className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover/player:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-moss-950/60 via-moss-950/15 to-moss-950/10" />

          {badgeText ? (
            <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-washi/90 px-3.5 py-1.5 text-[10px] font-medium tracking-[0.16em] text-moss-800 uppercase shadow-sm backdrop-blur-md sm:top-5 sm:left-5">
              <span className="h-1.5 w-1.5 rounded-full bg-moss-600" aria-hidden="true" />
              <span>{badgeText}</span>
            </div>
          ) : null}

          <button
            type="button"
            onClick={() => setStarted(true)}
            data-cursor={dict.videoPlayer.cursorWatch}
            className="group/btn absolute inset-0 z-20 flex cursor-pointer items-center justify-center p-4 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-washi"
          >
            <div className="flex max-w-[92%] items-center gap-3.5 rounded-full bg-washi/88 px-5 py-3.5 text-left shadow-[0_20px_60px_rgba(20,30,15,0.42)] ring-1 ring-washi/70 backdrop-blur-xl transition duration-300 group-hover/btn:scale-[1.03] group-hover/btn:bg-washi active:scale-95 sm:gap-4 sm:px-7 sm:py-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-moss-600 text-washi shadow-[0_6px_20px_rgba(80,100,60,0.35)] transition-transform duration-300 group-hover/btn:scale-105 sm:h-12 sm:w-12">
                {started && !ready ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-washi border-t-transparent" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4 fill-current sm:h-5 sm:w-5" aria-hidden="true" />
                )}
              </span>

              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="truncate font-display text-lg leading-tight font-medium text-moss-900 sm:text-xl">
                  {ctaTitle}
                </span>
                <span className="truncate text-[10px] font-medium tracking-[0.16em] text-earth-600 uppercase sm:text-[11px]">
                  {ctaSubtitle}
                </span>
              </span>
            </div>
          </button>
        </div>
      ) : null}

      {/* Transparent click/tap catcher & Slim Auto-Hiding Custom Zen Control Dock */}
      {started && ready ? (
        <>
          <button
            type="button"
            onClick={handleSurfaceClick}
            aria-label={isPlaying ? dict.videoPlayer.toggleOrPause : dict.videoPlayer.resumeVideo}
            className="absolute inset-0 z-20 cursor-pointer bg-transparent focus-visible:outline-none"
          />

          <div
            className={`absolute inset-x-2.5 bottom-2 z-30 transition-all duration-300 sm:inset-x-4 sm:bottom-3 ${
              controlsVisible || !isPlaying || qualityMenuOpen
                ? 'translate-y-0 opacity-100'
                : 'pointer-events-none translate-y-3 opacity-0'
            }`}
          >
            {/* Quality Popover (YouTube mode) */}
            <AnimatePresence>
              {qualityMenuOpen && !useLocal ? (
                <m.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  className="mb-2 ml-auto w-40 rounded-2xl bg-moss-950/92 p-1.5 text-xs text-washi shadow-xl ring-1 ring-washi/15 backdrop-blur-xl"
                >
                  <p className="px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] text-washi/60 uppercase">
                    {dict.videoPlayer.quality}
                  </p>
                  {availableQualities.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleQualityChange(q)}
                      className="flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-xs transition hover:bg-washi/12"
                    >
                      <span>
                        {q === 'default'
                          ? dict.videoPlayer.qualityAuto
                          : q === 'highres'
                            ? dict.videoPlayer.qualityMax
                            : (QUALITY_LABELS[q] ?? q)}
                      </span>
                      {currentQuality === q ? (
                        <Check className="h-3.5 w-3.5 text-moss-400" aria-hidden="true" />
                      ) : null}
                    </button>
                  ))}
                </m.div>
              ) : null}
            </AnimatePresence>

            {/* Slim Floating Pill Bar */}
            <div className="flex items-center gap-2 rounded-full bg-moss-950/82 px-2.5 py-1.5 text-washi shadow-[0_12px_32px_rgba(0,0,0,0.45)] ring-1 ring-washi/14 backdrop-blur-xl sm:gap-3 sm:px-4 sm:py-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? dict.videoPlayer.pause : dict.videoPlayer.play}
                className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-washi/14 text-washi transition hover:bg-moss-500 sm:h-8 sm:w-8"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                ) : (
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                )}
              </button>

              <div className="flex flex-1 items-center gap-2 sm:gap-3">
                <span className="font-mono text-[10px] tabular-nums text-washi/85 sm:text-[11px]">
                  {formatTime(currentTime)}
                </span>

                <div
                  role="slider"
                  tabIndex={0}
                  aria-label={dict.videoPlayer.timelineAria}
                  aria-valuemin={0}
                  aria-valuemax={Math.floor(duration)}
                  aria-valuenow={Math.floor(currentTime)}
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect()
                    handleSeek((e.clientX - rect.left) / rect.width)
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight') handleSeek((currentTime + 5) / (duration || 1))
                    if (e.key === 'ArrowLeft') handleSeek((currentTime - 5) / (duration || 1))
                  }}
                  className="group/bar relative flex h-5 flex-1 cursor-pointer items-center"
                >
                  <div className="h-1 w-full overflow-hidden rounded-full bg-washi/20 sm:h-1.5">
                    <div
                      className="h-full rounded-full bg-moss-400 transition-[width] duration-150"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-washi shadow transition-transform group-hover/bar:scale-125 sm:h-3 sm:w-3"
                    style={{ left: `${progressPercent}%` }}
                  />
                </div>

                <span className="hidden font-mono text-[11px] tabular-nums text-washi/70 sm:inline">
                  {formatTime(duration)}
                </span>
              </div>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? dict.videoPlayer.unmute : dict.videoPlayer.mute}
                className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-washi/85 transition hover:bg-washi/14 hover:text-washi sm:h-8 sm:w-8"
              >
                {isMuted ? (
                  <VolumeX className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                )}
              </button>

              {!useLocal ? (
                <button
                  type="button"
                  onClick={() => {
                    setQualityMenuOpen((prev) => !prev)
                    setControlsVisible(true)
                  }}
                  aria-label={dict.videoPlayer.changeQuality}
                  aria-expanded={qualityMenuOpen}
                  className="flex h-7 cursor-pointer items-center gap-1 rounded-full px-2 text-[10px] font-medium text-washi/85 transition hover:bg-washi/14 hover:text-washi sm:h-8 sm:px-2.5"
                >
                  <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">
                    {currentQuality === 'hd1080'
                      ? '1080p'
                      : currentQuality === 'hd720'
                        ? '720p'
                        : 'HD'}
                  </span>
                </button>
              ) : null}

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={
                  isFullscreen ? dict.videoPlayer.exitFullscreen : dict.videoPlayer.fullscreen
                }
                className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-washi/85 transition hover:bg-washi/14 hover:text-washi sm:h-8 sm:w-8"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </>
      ) : null}
    </div>
  )
}
