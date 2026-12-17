export type Locale = 'pt' | 'en' | 'es' | 'ja' | 'zh' | 'ko'

export interface LanguageOption {
  code: Locale
  nativeLabel: string
  shortLabel: string
  flagCode: 'BR' | 'GB' | 'ES' | 'JP' | 'CN' | 'KR'
  htmlLang: string
  ogLocale: string
}

export const SUPPORTED_LANGUAGES: readonly LanguageOption[] = [
  {
    code: 'pt',
    nativeLabel: 'Português',
    shortLabel: 'PT',
    flagCode: 'BR',
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
  },
  {
    code: 'en',
    nativeLabel: 'English',
    shortLabel: 'EN',
    flagCode: 'GB',
    htmlLang: 'en',
    ogLocale: 'en_US',
  },
  {
    code: 'es',
    nativeLabel: 'Español',
    shortLabel: 'ES',
    flagCode: 'ES',
    htmlLang: 'es',
    ogLocale: 'es_ES',
  },
  {
    code: 'ja',
    nativeLabel: '日本語',
    shortLabel: 'JA',
    flagCode: 'JP',
    htmlLang: 'ja',
    ogLocale: 'ja_JP',
  },
  {
    code: 'zh',
    nativeLabel: '中文',
    shortLabel: 'ZH',
    flagCode: 'CN',
    htmlLang: 'zh-CN',
    ogLocale: 'zh_CN',
  },
  {
    code: 'ko',
    nativeLabel: '한국어',
    shortLabel: 'KO',
    flagCode: 'KR',
    htmlLang: 'ko',
    ogLocale: 'ko_KR',
  },
] as const

export const VALID_LOCALES: readonly Locale[] = SUPPORTED_LANGUAGES.map((l) => l.code)

export interface TranslationDictionary {
  meta: {
    homeTitle: string
    caminhadasTitle: string
    privacyTitle: string
    termsTitle: string
  }
  nav: {
    ariaMain: string
    ariaHome: string
    visit: string
    caminhada: string
    retreats: string
    gallery: string
    reviews: string
    faq: string
    contribution: string
    directions: string
    openMenu: string
    closeMenu: string
    selectLanguage: string
    cursorSupport: string
  }
  status: {
    defaultTimezone: string
    openNow: string
    closedNow: string
  }
  hero: {
    badgeZen: string
    badgeLocation: string
    title: string
    subtitleItalic: string
    description: string
    primaryCta: string
    secondaryCta: string
    secondaryCtaSublabel: string
    cursorSangha: string
    cursorVisit: string
    artworkAlt: string
    artworkCaptionLeft: string
    artworkCaptionRight: string
  }
  videoShowcase: {
    sectionAria: string
    barTitle: string
    barBadge: string
    barSubtitle: string
    desktopPosterAlt: string
    desktopCtaTitle: string
    desktopCtaSubtitle: string
    mobilePosterAlt: string
    mobileCtaTitle: string
    mobileCtaSubtitle: string
    mobileCredits: string
    mobileReelCta: string
  }
  videoPlayer: {
    startSuffix: string
    toggleOrPause: string
    resumeVideo: string
    quality: string
    qualityAuto: string
    qualityMax: string
    pause: string
    play: string
    timelineAria: string
    unmute: string
    mute: string
    changeQuality: string
    exitFullscreen: string
    fullscreen: string
    cursorWatch: string
  }
  visit: {
    titlePrefix: string
    titleItalic: string
    caption: string
    hoursHeading: string
    hoursLines: readonly { day: string; hours: string }[]
    scheduleButton: string
    scheduleNote: string
    syncedGoogleNote: string
    retreatBadge: string
    retreatTitle: string
    retreatSummary: string
    retreatButton: string
    locationBadge: string
    locationTitle: string
    locationAddressNote: string
    directionsButton: string
    fixedPracticesHeading: string
    fixedPracticesSub: string
    fixedPractices: readonly { day: string; hours: string; href?: string }[]
    cursorSchedule: string
    cursorRetreats: string
    cursorRoutes: string
  }
  history: {
    eyebrow: string
    titlePrefix: string
    titleItalic: string
    lead: string
    beats: readonly { year: string; title: string; text: string }[]
    altAltar: string
    altFront: string
  }
  values: {
    ariaLabel: string
    missionTitle: string
    missionDescription: string
    visionTitle: string
    visionDescription: string
    valuesHeading: string
    defaultNote: string
    rowOne: readonly { word: string; note: string; filled: boolean }[]
    rowTwo: readonly { word: string; note: string; filled: boolean }[]
  }
  retreats: {
    badge: string
    title: string
    titleItalic: string
    caption: string
    pillars: readonly { id: string; tag: string; title: string; description: string }[]
    chooseHeading: string
    optionRetreatEyebrow: string
    optionRetreatTitle: string
    optionWalkEyebrow: string
    optionWalkTitle: string
    cursorRetreats: string
    cursorWalk: string
  }
  monks: {
    eyebrow: string
    titlePrefix: string
    titleItalic: string
    caption: string
    tapToRead: string
    tapToFlip: string
    ariaFlipToBack: string
    ariaFlipToFront: string
    cursorFlip: string
    cursorBack: string
    members: readonly {
      id: string
      role: string
      years?: string
      name: string
      alt: string
      summary: string
      fullBio: string
      highlights: readonly string[]
      imageKey: 'person1' | 'person2' | 'person3'
    }[]
  }
  buddhism: {
    eyebrow: string
    titlePrefix: string
    titleItalic: string
    description: string
    principles: readonly { kanji: string; term: string; meaning: string }[]
    altZazenDetail: string
    altBuddhaRelief: string
    altZendoHall: string
    breath: {
      idle: string
      inhale: string
      hold: string
      exhale: string
      complete: string
      completeClock: string
      remainingSuffix: string
      repeatBtn: string
      pauseBtn: string
      startBtn: string
      resumeBtn: string
      ariaRepeat: string
      ariaPause: string
      ariaStart: string
      ariaReset: string
      ariaMuteBell: string
      ariaEnableBell: string
    }
  }
  gallery: {
    ariaSection: string
    eyebrow: string
    ariaEnlargePrefix: string
    ariaDialogPrefix: string
    ariaClose: string
    ariaPrev: string
    ariaNext: string
    cursorView: string
    plates: readonly {
      id: string
      imageKey:
        | 'templeTwilight'
        | 'sakuraFachada'
        | 'buddhaBronze'
        | 'sakuraTunnel'
        | 'templeFront'
        | 'retiroGrupo'
        | 'japaoToshoji'
        | 'diversidade'
        | 'altarCeremony'
      title: string
      subtitle: string
      credit?: string
      alt: string
    }[]
  }
  media: {
    badge: string
    title: string
    titleItalic: string
    caption: string
    tourismBadge: string
    featured: {
      ctaTitle: string
      ctaSubtitle: string
      badgeText: string
      creditLabel: string
      title: string
      subtitle: string
      creatorCta: string
      youtubeCta: string
    }
    spotlights: readonly {
      id: string
      creatorName: string
      category: string
      title: string
      summary: string
      href: string
      platform: 'instagram' | 'youtube'
      thumbnailKey: 'globoSp1' | 'reelYanBadachu' | 'sakuraFachada' | 'diversidade'
    }[]
    partnersHeading: string
    cursorCredit: string
    partnerRoles: Record<string, string>
  }
  reviews: {
    eyebrow: string
    titlePrefix: string
    titleItalic: string
    caption: string
    googleAriaTemplate: string
    googleCountSuffix: string
    tripadvisorAriaTemplate: string
    tripadvisorCountSuffix: string
    ratingAriaTemplate: string
    photosOnGoogleSuffix: string
    morePhotosSuffix: string
    cursorRead: string
    modalAriaPrefix: string
    modalCloseAria: string
    modalPrevPhoto: string
    modalNextPhoto: string
    modalViewPhotosTemplate: string
    modalViewOriginalTemplate: string
    items: Record<
      string,
      {
        text: string
        context: string
        relativeTime: string
      }
    >
  }
  faq: {
    badge: string
    title: string
    titleItalic: string
    caption: string
    whatsappCta: string
    items: readonly { id: string; question: string; answer: string }[]
  }
  community: {
    eyebrow: string
    titlePrefix: string
    titleItalic: string
    caption: string
    voiceEyebrow: string
    visitedHeading: string
    visitedBody: string
    reviewCta: string
    reviewSub: string
    officialChannelsHeading: string
    officialChannelsAria: string
    cursorExperience: string
    channelLabels: Record<string, string>
    map: {
      iframeTitle: string
      collapseMap: string
      eyebrow: string
      openMap: string
      cursorMap: string
    }
  }
  contribution: {
    eyebrow: string
    title: string
    titleItalic: string
    description: string
    purposes: readonly string[]
    pillars: readonly [string, string, string]
    pixLabel: string
    copyBtn: string
    copyCodeBtn: string
    copiedBtn: string
    voluntaryNote: string
    whatsappCta: string
    closeAria: string
  }
  footer: {
    sinceText: string
    privacy: string
    terms: string
  }
  caminhadas: {
    backToTemple: string
    badgeFree: string
    badgeSchedule: string
    titlePrefix: string
    titleItalic: string
    description: string
    ctaGroup: string
    ctaGroupSub: string
    ctaInviteReel: string
    welcomingAria: string
    welcomingItems: readonly {
      eyebrow: string
      title: string
      text: string
    }[]
    heroMap: {
      svgAria: string
      elevSvgAria: string
      arrivedSub: string
      replayBtn: string
      pauseBtn: string
      resumeBtn: string
      ariaReplay: string
      ariaPause: string
      ariaResume: string
      googleMapsLink: string
      landmarks: Record<string, { label: string; sub: string }>
    }
    trail: {
      eyebrowPrefix: string
      titlePrefix: string
      titleItalic: string
      description: string
      stepCounterTemplate: string
      openRouteBtn: string
      checkpoints: readonly {
        id: string
        time: string
        km: string
        elevation: string
        title: string
        streets: string
        description: string
        tipLabel: string
        tipText: string
        photoAlt: string
      }[]
    }
    memories: {
      eyebrow: string
      titlePrefix: string
      titleItalic: string
      twoYearReelCta: string
      items: readonly {
        id: string
        title: string
        meta: string
        description: string
      }[]
    }
    closing: {
      eyebrow: string
      heading: string
      body: string
      cta: string
    }
  }
  privacy: {
    backLabel: string
    eyebrow: string
    titlePrefix: string
    titleItalic: string
    updated: string
    sections: readonly { heading: string; body: string; hasEmailLink?: boolean }[]
  }
  terms: {
    backLabel: string
    eyebrow: string
    titlePrefix: string
    titleItalic: string
    updated: string
    sections: readonly { heading: string; body: string; hasEmailLink?: boolean }[]
  }
  notFound: {
    eyebrow: string
    titlePrefix: string
    titleItalic: string
    body: string
    cta: string
  }
  errorPage: {
    eyebrow: string
    titlePrefix: string
    titleItalic: string
    body: string
    cta: string
  }
}
