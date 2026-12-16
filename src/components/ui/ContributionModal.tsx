'use client'

import { ArrowUpRight, Check, Copy, HeartHandshake, MessageCircle, X } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useEffect, useState } from 'react'

import { TrackedLink } from '@/components/ui/TrackedLink'
import { CONTRIBUTION_CONTENT } from '@/data/content'
import { useI18n } from '@/i18n'

interface ContributionModalProps {
  open: boolean
  onClose: () => void
}

const PIX_KEY = process.env.NEXT_PUBLIC_PIX_KEY?.trim() || ''

export function ContributionModal({ open, onClose }: ContributionModalProps) {
  const { dict } = useI18n()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  const handleCopyPix = async () => {
    if (!PIX_KEY) return
    try {
      await navigator.clipboard.writeText(PIX_KEY)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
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
            className="relative w-full max-w-lg overflow-hidden rounded-[2.25rem] bg-washi p-7 shadow-[0_32px_90px_rgba(24,34,18,0.28)] ring-1 ring-moss-500/12 sm:p-9"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={dict.contribution.closeAria}
              className="absolute top-6 right-6 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-moss-500/10 text-moss-700 transition hover:bg-moss-500/20"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="space-y-6">
              <div className="space-y-3 pr-10">
                <div className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-moss-600 uppercase">
                  <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                  <span>{dict.contribution.eyebrow}</span>
                </div>

                <h2
                  id="contribution-modal-title"
                  className="font-display text-4xl leading-[1.02] font-light text-moss-800"
                >
                  {dict.contribution.title}{' '}
                  <span className="italic text-earth-500">{dict.contribution.titleItalic}</span>
                </h2>

                <p className="text-justify text-sm leading-relaxed text-ink-soft">
                  {dict.contribution.description}
                </p>
              </div>

              <ul className="space-y-2.5 rounded-2xl bg-washi-sage/60 p-5 text-xs leading-relaxed text-moss-900">
                {dict.contribution.purposes.map((purpose) => (
                  <li key={purpose} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-moss-600"
                    />
                    <span>{purpose}</span>
                  </li>
                ))}
              </ul>

              {PIX_KEY ? (
                <div className="flex items-center justify-between gap-3 rounded-2xl bg-earth-100/75 px-4 py-3">
                  <div className="min-w-0">
                    <p className="text-[10px] font-medium tracking-[0.16em] text-earth-700 uppercase">
                      {dict.contribution.pixLabel}
                    </p>
                    <p className="truncate font-mono text-xs text-moss-900">{PIX_KEY}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyPix}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-earth-600 px-3.5 py-2 text-[11px] font-medium text-washi transition hover:bg-earth-700"
                  >
                    {copied ? (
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
                </div>
              ) : null}

              <div className="flex flex-col gap-2.5 pt-1">
                <TrackedLink
                  href={CONTRIBUTION_CONTENT.officialCtaHref}
                  analyticsKey="contribution.official"
                  onClick={onClose}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-moss-600 px-6 py-3.5 text-xs font-medium tracking-[0.14em] text-washi uppercase transition hover:bg-moss-700"
                >
                  <span>{dict.contribution.officialCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </TrackedLink>

                <TrackedLink
                  href={CONTRIBUTION_CONTENT.whatsappCtaHref}
                  analyticsKey="contribution.whatsapp"
                  onClick={onClose}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-washi-sage/75 px-6 py-3 text-xs font-medium tracking-[0.12em] text-moss-800 uppercase transition hover:bg-washi-sage"
                >
                  <MessageCircle className="h-4 w-4 text-moss-600" aria-hidden="true" />
                  <span>{dict.contribution.whatsappCta}</span>
                </TrackedLink>
              </div>
            </div>
          </m.div>
        </m.div>
      ) : null}
    </AnimatePresence>
  )
}
