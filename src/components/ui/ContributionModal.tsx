'use client'

import {
  Check,
  Copy,
  HeartHandshake,
  Landmark,
  MessageCircle,
  QrCode,
  Sparkles,
  Trees,
  X,
} from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import QRCode from 'qrcode'
import { useEffect, useMemo, useState } from 'react'

import { TrackedLink } from '@/components/ui/TrackedLink'
import { CONTRIBUTION_CONTENT } from '@/data/content'
import { useI18n } from '@/i18n'
import { buildStaticPixPayload } from '@/lib/pix'

interface ContributionModalProps {
  open: boolean
  onClose: () => void
}

const PIX_KEY = process.env.NEXT_PUBLIC_PIX_KEY?.trim() || 'Temploenkoji@gmail.com'

const PILLAR_ICONS = [Trees, Landmark, Sparkles] as const

export function ContributionModal({ open, onClose }: ContributionModalProps) {
  const { dict } = useI18n()
  const [copiedMode, setCopiedMode] = useState<'key' | 'code' | null>(null)
  const [qrDataUrl, setQrDataUrl] = useState<string>('')

  const pixPayload = useMemo(() => buildStaticPixPayload({ key: PIX_KEY }), [])

  useEffect(() => {
    if (!open) return

    let active = true
    QRCode.toDataURL(pixPayload, {
      width: 240,
      margin: 1,
      color: {
        dark: '#22301a',
        light: '#00000000',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url)
      })
      .catch(() => {
        if (active) setQrDataUrl('')
      })

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      active = false
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose, pixPayload])

  const handleCopy = async (mode: 'key' | 'code') => {
    try {
      await navigator.clipboard.writeText(mode === 'key' ? PIX_KEY : pixPayload)
      setCopiedMode(mode)
      window.setTimeout(() => setCopiedMode(null), 2400)
    } catch {
      setCopiedMode(null)
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contribution-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-moss-950/45 p-4 backdrop-blur-md sm:p-6"
        >
          <m.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-[2rem] bg-washi p-6 shadow-[0_32px_90px_rgba(24,34,18,0.28)] ring-1 ring-moss-500/12 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={dict.contribution.closeAria}
              className="absolute top-5 right-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-moss-500/10 text-moss-700 transition hover:bg-moss-500/20"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="space-y-5 text-center">
              {/* Compact header */}
              <div className="space-y-2 pt-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.2em] text-moss-600 uppercase">
                  <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{dict.contribution.eyebrow}</span>
                </div>

                <h2
                  id="contribution-modal-title"
                  className="font-display text-3xl leading-[1.05] font-light text-moss-800 sm:text-4xl"
                >
                  {dict.contribution.title}{' '}
                  <span className="italic text-earth-500">{dict.contribution.titleItalic}</span>
                </h2>

                <p className="text-xs text-ink-soft">{dict.contribution.voluntaryNote}</p>
              </div>

              {/* Visual 3-icon strip */}
              <div className="grid grid-cols-3 gap-2">
                {dict.contribution.pillars.map((label, idx) => {
                  const Icon = PILLAR_ICONS[idx] ?? Trees
                  return (
                    <div
                      key={label}
                      className="flex flex-col items-center gap-1.5 rounded-2xl bg-washi-sage/55 px-2 py-3 text-moss-800"
                    >
                      <Icon className="h-4 w-4 text-moss-600" aria-hidden="true" />
                      <span className="text-[11px] leading-tight font-medium">{label}</span>
                    </div>
                  )
                })}
              </div>

              {/* Visual Pix QR + Quick Copy */}
              <div className="flex flex-col items-center gap-4 rounded-2xl bg-earth-100/60 p-5 ring-1 ring-earth-500/12">
                <div className="flex h-40 w-40 items-center justify-center rounded-2xl bg-white/90 p-2.5 shadow-sm ring-1 ring-moss-900/6">
                  {qrDataUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={qrDataUrl}
                      alt={`QR Code Pix ${PIX_KEY}`}
                      width={140}
                      height={140}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <QrCode className="h-12 w-12 text-moss-400" aria-hidden="true" />
                  )}
                </div>

                <div className="space-y-1">
                  <p className="text-[10px] font-medium tracking-[0.18em] text-earth-700 uppercase">
                    {dict.contribution.pixLabel}
                  </p>
                  <p className="font-mono text-sm font-medium text-moss-900 select-all">
                    {PIX_KEY}
                  </p>
                </div>

                <div className="flex w-full flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => handleCopy('key')}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-moss-600 px-4 py-2.5 text-xs font-medium text-washi transition hover:bg-moss-700"
                  >
                    {copiedMode === 'key' ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{dict.contribution.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{dict.contribution.copyBtn}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy('code')}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-washi px-4 py-2.5 text-xs font-medium text-moss-800 ring-1 ring-moss-600/20 transition hover:bg-washi-sage/60"
                  >
                    {copiedMode === 'code' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-moss-600" aria-hidden="true" />
                        <span>{dict.contribution.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <QrCode className="h-3.5 w-3.5 text-moss-600" aria-hidden="true" />
                        <span>{dict.contribution.copyCodeBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Subtle WhatsApp link */}
              <TrackedLink
                href={CONTRIBUTION_CONTENT.whatsappCtaHref}
                analyticsKey="contribution.whatsapp"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-moss-700 transition hover:text-moss-900"
              >
                <MessageCircle className="h-3.5 w-3.5 text-moss-600" aria-hidden="true" />
                <span>{dict.contribution.whatsappCta}</span>
              </TrackedLink>
            </div>
          </m.div>
        </m.div>
      ) : null}
    </AnimatePresence>
  )
}
