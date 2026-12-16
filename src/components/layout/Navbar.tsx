'use client'

import {
  ArrowUpRight,
  ChevronDown,
  Compass,
  Footprints,
  HeartHandshake,
  HelpCircle,
  Images,
  Menu,
  MessageSquareQuote,
  Navigation,
  Trees,
  X,
} from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import Link from 'next/link'
import { type MouseEvent, useEffect, useState } from 'react'

import { ContributionModal } from '@/components/ui/ContributionModal'
import { EnkojiLogo } from '@/components/ui/EnkojiLogo'
import { LanguageSelector } from '@/components/ui/LanguageSelector'
import { ScrollProgressBar } from '@/components/ui/ScrollProgressBar'
import { SocialIcon } from '@/components/ui/SocialIcons'
import { TrackedLink } from '@/components/ui/TrackedLink'
import { EXTERNAL_LINKS } from '@/data/links'
import { useI18n } from '@/i18n'
import { smoothScrollToHash } from '@/lib/smoothScroll'

function renderMobileNavIcon(href: string) {
  switch (href) {
    case '#infos':
      return <Compass className="h-4 w-4 text-moss-600" aria-hidden="true" />
    case '/caminhadas':
      return <Footprints className="h-4 w-4 text-moss-600" aria-hidden="true" />
    case '#retiros':
      return <Trees className="h-4 w-4 text-moss-600" aria-hidden="true" />
    case '#gallery':
      return <Images className="h-4 w-4 text-moss-600" aria-hidden="true" />
    case '#reviews':
      return <MessageSquareQuote className="h-4 w-4 text-moss-600" aria-hidden="true" />
    default:
      return <HelpCircle className="h-4 w-4 text-moss-600" aria-hidden="true" />
  }
}

export function Navbar() {
  const { dict } = useI18n()
  const [isOpen, setIsOpen] = useState(false)
  const [mobileRoutesOpen, setMobileRoutesOpen] = useState(false)
  const [contributionOpen, setContributionOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const navItems = [
    { href: '#infos', label: dict.nav.visit },
    { href: '/caminhadas', label: dict.nav.caminhada },
    { href: '#retiros', label: dict.nav.retreats },
    { href: '#gallery', label: dict.nav.gallery },
    { href: '#reviews', label: dict.nav.reviews },
    { href: '#faq', label: dict.nav.faq },
  ] as const

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        setMobileRoutesOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsOpen(false)
    setMobileRoutesOpen(false)

    if (!href.startsWith('#')) return

    if (window.location.pathname === '/') {
      event.preventDefault()
      smoothScrollToHash(href)
    } else {
      event.preventDefault()
      window.location.href = href === '#' ? '/' : `/${href}`
    }
  }

  return (
    <>
      <ScrollProgressBar />
      <header
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ease-out ${
          scrolled ? 'px-4 pt-3 sm:px-8' : 'px-0 pt-0'
        }`}
      >
        <nav
          aria-label={dict.nav.ariaMain}
          className={`mx-auto flex items-center justify-between transition-all duration-500 ease-out ${
            scrolled
              ? 'h-16 max-w-6xl rounded-full bg-washi/86 px-5 shadow-[0_8px_36px_rgba(42,55,31,0.08)] backdrop-blur-xl sm:px-7'
              : 'h-24 max-w-screen-2xl bg-transparent px-6 sm:px-12'
          }`}
        >
          <Link
            href="/"
            onClick={(event) => handleAnchorClick(event, '#')}
            aria-label={dict.nav.ariaHome}
            className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss-600"
          >
            <EnkojiLogo priority className={scrolled ? 'h-10 sm:h-11' : 'h-12 sm:h-14'} />
          </Link>

          <ul className="hidden items-center gap-5 xl:gap-7 lg:flex">
            {navItems.map((item) => {
              const isRoute = item.href.startsWith('/')
              const linkClasses =
                'group relative py-1 text-[13px] font-medium tracking-[0.05em] whitespace-nowrap text-moss-800/85 transition-colors hover:text-moss-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss-600'

              return (
                <li key={item.href}>
                  {isRoute ? (
                    <Link
                      href={item.href}
                      onClick={() => {
                        setIsOpen(false)
                        setMobileRoutesOpen(false)
                      }}
                      className={linkClasses}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="absolute right-0 -bottom-0.5 left-0 h-px origin-center scale-x-0 bg-moss-600/80 transition-transform duration-300 group-hover:scale-x-100"
                      />
                    </Link>
                  ) : (
                    <a
                      href={`/${item.href}`}
                      onClick={(event) => handleAnchorClick(event, item.href)}
                      className={linkClasses}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="absolute right-0 -bottom-0.5 left-0 h-px origin-center scale-x-0 bg-moss-600/80 transition-transform duration-300 group-hover:scale-x-100"
                      />
                    </a>
                  )}
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Single responsive Flat Language Select directly to the left of Contribuição */}
            <LanguageSelector />

            <button
              type="button"
              onClick={() => setContributionOpen(true)}
              data-cursor={dict.nav.cursorSupport}
              className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-full bg-moss-600/95 px-5 py-2 text-xs font-medium tracking-[0.12em] text-washi transition duration-300 hover:bg-moss-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss-600 lg:inline-flex"
            >
              {dict.nav.contribution}
            </button>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation-menu"
              aria-label={isOpen ? dict.nav.closeMenu : dict.nav.openMenu}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-moss-500/12 text-moss-700 transition hover:bg-moss-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss-600 lg:hidden"
            >
              {isOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Animated Mobile Drawer with Icons + Como chegar (Maps & Waze) */}
        <AnimatePresence>
          {isOpen ? (
            <m.div
              id="mobile-navigation-menu"
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.97 }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-3 max-w-5xl origin-top rounded-3xl bg-washi/96 p-5 shadow-[0_24px_60px_rgba(42,55,31,0.14)] ring-1 ring-moss-500/10 backdrop-blur-2xl lg:hidden"
            >
              <ul className="flex flex-col gap-1">
                {navItems.map((item, idx) => {
                  const isRoute = item.href.startsWith('/')
                  const itemClasses =
                    'flex items-center gap-3.5 rounded-2xl px-3.5 py-2.5 font-display text-2xl font-light text-moss-800 transition hover:bg-moss-500/10'

                  return (
                    <m.li
                      key={item.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: 0.04 + idx * 0.035,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {isRoute ? (
                        <Link
                          href={item.href}
                          onClick={() => {
                            setIsOpen(false)
                            setMobileRoutesOpen(false)
                          }}
                          className={itemClasses}
                        >
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-moss-500/10">
                            {renderMobileNavIcon(item.href)}
                          </span>
                          <span>{item.label}</span>
                        </Link>
                      ) : (
                        <a
                          href={`/${item.href}`}
                          onClick={(event) => handleAnchorClick(event, item.href)}
                          className={itemClasses}
                        >
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-moss-500/10">
                            {renderMobileNavIcon(item.href)}
                          </span>
                          <span>{item.label}</span>
                        </a>
                      )}
                    </m.li>
                  )
                })}
              </ul>

              {/* Mobile Action Bar: Como chegar (expandable) + Contribuição */}
              <div className="mt-4 space-y-2.5 border-t border-moss-500/12 pt-4">
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setMobileRoutesOpen((prev) => !prev)}
                    aria-expanded={mobileRoutesOpen}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-earth-600/90 px-4 py-3 text-[11px] font-medium tracking-[0.14em] text-washi uppercase transition hover:bg-earth-700"
                  >
                    <Navigation className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{dict.nav.directions}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 shrink-0 transition-transform duration-300 ${
                        mobileRoutesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false)
                      setMobileRoutesOpen(false)
                      setContributionOpen(true)
                    }}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-moss-600 px-4 py-3 text-[11px] font-medium tracking-[0.14em] text-washi uppercase transition hover:bg-moss-700"
                  >
                    <HeartHandshake className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{dict.nav.contribution}</span>
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {mobileRoutesOpen ? (
                    <m.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <TrackedLink
                          href={EXTERNAL_LINKS.track.maps}
                          analyticsKey="nav.mobile.maps"
                          onClick={() => setIsOpen(false)}
                          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-washi-sage/75 px-3 py-2.5 text-xs font-medium text-moss-800 transition hover:bg-washi-sage"
                        >
                          <SocialIcon id="maps" className="h-4 w-4" />
                          <span>Google Maps</span>
                          <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                        </TrackedLink>

                        <TrackedLink
                          href={EXTERNAL_LINKS.track.waze}
                          analyticsKey="nav.mobile.waze"
                          onClick={() => setIsOpen(false)}
                          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-washi-sage/75 px-3 py-2.5 text-xs font-medium text-moss-800 transition hover:bg-washi-sage"
                        >
                          <SocialIcon id="waze" className="h-4 w-4" />
                          <span>Waze</span>
                          <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                        </TrackedLink>
                      </div>
                    </m.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </m.div>
          ) : null}
        </AnimatePresence>
      </header>

      <ContributionModal open={contributionOpen} onClose={() => setContributionOpen(false)} />
    </>
  )
}
