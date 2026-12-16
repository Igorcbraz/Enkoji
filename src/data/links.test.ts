import { describe, expect, it } from 'vitest'

import {
  BUDDHISM_CONTENT,
  COMMUNITY_CONTENT,
  GALLERY_PLATES,
  HISTORY_CONTENT,
  MONKS_CONTENT,
  NAV_ITEMS,
  RETREATS_CONTENT,
  VISIT_CONTENT,
} from './content'
import { FAQ_CONTENT } from './faq'
import { EXTERNAL_LINKS, SOCIAL_CHANNELS } from './links'

describe('EXTERNAL_LINKS and content integrity', () => {
  const allExternalUrls = [
    ...Object.values(EXTERNAL_LINKS.socialMedia),
    ...Object.values(EXTERNAL_LINKS.track),
    EXTERNAL_LINKS.schedule,
    EXTERNAL_LINKS.retreat,
    EXTERNAL_LINKS.joinUs,
  ]

  it('contains only trimmed, valid http(s) or mailto URLs', () => {
    for (const url of allExternalUrls) {
      expect(url).toBe(url.trim())
      expect(() => new URL(url)).not.toThrow()
      expect(url.startsWith('https://') || url.startsWith('mailto:')).toBe(true)
    }
  })

  it('provides accessible labels for every social channel', () => {
    expect(SOCIAL_CHANNELS.length).toBe(6)
    for (const channel of SOCIAL_CHANNELS) {
      expect(channel.label.trim().length).toBeGreaterThan(5)
      expect(channel.analyticsKey.trim().length).toBeGreaterThan(0)
    }
  })

  it('validates all navigation items against real anchors or internal routes', () => {
    const sectionIds = new Set<string>([
      VISIT_CONTENT.id,
      HISTORY_CONTENT.id,
      MONKS_CONTENT.id,
      BUDDHISM_CONTENT.id,
      RETREATS_CONTENT.id,
      COMMUNITY_CONTENT.galleryId,
      COMMUNITY_CONTENT.experienceId,
      'reviews',
      FAQ_CONTENT.id,
    ])

    for (const item of NAV_ITEMS) {
      if (item.href.startsWith('#')) {
        expect(sectionIds.has(item.href.slice(1))).toBe(true)
      } else {
        expect(item.href.startsWith('/')).toBe(true)
      }
    }
  })

  it('maintains historical consistency for Rev. Tensho Ohata and gallery alt descriptions', () => {
    const combinedHistory = HISTORY_CONTENT.paragraphs.join(' ')
    expect(combinedHistory).toContain('1918')
    expect(combinedHistory).not.toContain('1920')

    for (const plate of GALLERY_PLATES) {
      expect(plate.title.trim().length).toBeGreaterThan(2)
      expect(plate.alt.trim().length).toBeGreaterThan(15)
    }
  })
})
