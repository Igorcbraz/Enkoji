'use client'

import { ArrowUpRight, ChevronDown, MessageCircle } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useState } from 'react'

import { BlurTextReveal } from '@/components/motion/BlurTextReveal'
import { Reveal } from '@/components/motion/Reveal'
import { SplitTextReveal } from '@/components/motion/SplitTextReveal'
import { TrackedLink } from '@/components/ui/TrackedLink'
import { FAQ_CONTENT } from '@/data/faq'
import { EXTERNAL_LINKS } from '@/data/links'
import { useI18n } from '@/i18n'

export function FaqSection() {
  const { dict } = useI18n()
  const [openId, setOpenId] = useState<string | null>(FAQ_CONTENT.items[0]?.id ?? null)

  return (
    <section id={FAQ_CONTENT.id} className="relative scroll-mt-24 px-6 py-24 sm:px-12 lg:py-36">
      <div className="relative z-10 mx-auto grid max-w-screen-2xl grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
        {/* Left Sticky Column */}
        <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-5">
          <Reveal variant="fadeInTop">
            <p className="text-xs font-medium tracking-[0.24em] text-moss-600 uppercase">
              {dict.faq.badge}
            </p>
          </Reveal>

          <h2 className="font-display text-5xl leading-[0.98] font-light text-moss-800 sm:text-6xl lg:text-7xl">
            <SplitTextReveal text={dict.faq.title} />{' '}
            <span className="italic text-earth-500">
              <SplitTextReveal text={dict.faq.titleItalic} delay={0.14} />
            </span>
          </h2>

          <p className="max-w-md text-justify text-sm leading-relaxed text-ink-soft sm:text-base">
            <BlurTextReveal text={dict.faq.caption} />
          </p>

          <Reveal variant="fadeInBottom" delay={0.12} className="pt-2">
            <TrackedLink
              href={EXTERNAL_LINKS.socialMedia.whatsapp}
              analyticsKey="faq.whatsapp"
              className="group inline-flex items-center gap-2.5 rounded-full bg-washi-sage/80 px-5 py-3 text-xs font-medium tracking-[0.14em] text-moss-800 uppercase transition duration-300 hover:bg-moss-600 hover:text-washi"
            >
              <MessageCircle className="h-4 w-4 text-moss-600 transition group-hover:text-washi" />
              <span>{dict.faq.whatsappCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </TrackedLink>
          </Reveal>
        </div>

        {/* Right Accordion Column */}
        <div className="divide-y divide-moss-500/14 lg:col-span-7">
          {dict.faq.items.map((item, idx) => {
            const isOpen = openId === item.id
            return (
              <Reveal key={item.id} variant="fadeInBottom" delay={0.04 * idx}>
                <div className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="group flex w-full cursor-pointer items-center justify-between gap-6 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss-600"
                  >
                    <span className="font-display text-2xl leading-snug font-light text-moss-800 transition-colors group-hover:text-moss-600 sm:text-3xl">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition duration-300 ${
                        isOpen
                          ? 'bg-moss-600 text-washi'
                          : 'bg-moss-500/10 text-moss-700 group-hover:bg-moss-500/18'
                      }`}
                    >
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <m.div
                        id={`faq-panel-${item.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-4 pr-10 text-justify text-sm leading-relaxed text-ink-soft sm:text-[15px] sm:leading-7">
                          {item.answer}
                        </p>
                      </m.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
