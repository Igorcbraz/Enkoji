export const EXTERNAL_LINKS = {
  socialMedia: {
    instagram: 'https://www.instagram.com/temploenkoji/',
    facebook: 'https://www.facebook.com/Templo-Enkoji-702093283924657',
    whatsapp:
      'https://api.whatsapp.com/send?phone=5511913529667&text=Ol%C3%A1,%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20a%20programa%C3%A7%C3%A3o%20e%20pr%C3%A1ticas%20do%20Templo%20Enkoji.',
    whatsappGroupZazen: 'https://chat.whatsapp.com/FeFXfVFLM5E61T3rx1VgqG',
    whatsappGroupCaminhada: 'https://chat.whatsapp.com/LTBmtwAgOK42F1PB7oVvDE?mode=gi_t',
    whatsappGroupRetiro: 'https://chat.whatsapp.com/IYqq4JsJn5d0e9pqVr8gJe?mode=gi_t',
    youtube: 'https://www.youtube.com/@temploenkoji',
    mapsReview: 'https://g.page/r/CbW4barwEzszEBM/review',
    tripadvisor:
      'https://www.tripadvisor.com.br/Attraction_Review-g1731604-d23559127-Reviews-Templo_Enkoji-Itapecerica_da_Serra_State_of_Sao_Paulo.html',
    sympla: 'https://www.sympla.com.br/produtor/temploenkoji',
    meuRetiro: 'https://www.meuretiro.com.br/templo-enkoji',
    shop: 'https://www.enkoji.com.br/',
    email: 'mailto:temploenkoji@gmail.com',
  },
  track: {
    waze: 'https://ul.waze.com/ul?place=ChIJhUh0Wn6yz5QRtbhtqvATOzM&ll=-23.74567900%2C-46.86607150&navigate=yes&utm_campaign=default&utm_source=waze_website&utm_medium=lm_share_location',
    maps: 'https://g.page/r/CbW4barwEzszEBM',
  },
  schedule: 'https://www.instagram.com/temploenkoji/',
  retreat: 'https://lp.temploenkoji.org.br/',
  joinUs: 'https://chat.whatsapp.com/FeFXfVFLM5E61T3rx1VgqG',
} as const

export type SocialChannelId =
  'instagram' | 'facebook' | 'whatsapp' | 'youtube' | 'email' | 'linktree'

export interface SocialChannel {
  id: SocialChannelId
  label: string
  href: string
  analyticsKey: string
}

/**
 * Unified footer/community social bar (6 channels — clean 3x2 mobile grid & single desktop bar).
 * Maps & Waze live prominently in VisitSection, Navbar mobile drawer, and AddressMap.
 */
export const SOCIAL_CHANNELS: readonly SocialChannel[] = [
  {
    id: 'instagram',
    label: 'Instagram do Templo Enkoji',
    href: EXTERNAL_LINKS.socialMedia.instagram,
    analyticsKey: 'socialMedia.instagram',
  },
  {
    id: 'youtube',
    label: 'YouTube do Templo Enkoji',
    href: EXTERNAL_LINKS.socialMedia.youtube,
    analyticsKey: 'socialMedia.youtube',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp do Templo Enkoji',
    href: EXTERNAL_LINKS.socialMedia.whatsapp,
    analyticsKey: 'socialMedia.whatsapp',
  },
  {
    id: 'facebook',
    label: 'Facebook do Templo Enkoji',
    href: EXTERNAL_LINKS.socialMedia.facebook,
    analyticsKey: 'socialMedia.facebook',
  },
  {
    id: 'email',
    label: 'Enviar e-mail para o Templo Enkoji',
    href: EXTERNAL_LINKS.socialMedia.email,
    analyticsKey: 'socialMedia.email',
  },
  {
    id: 'linktree',
    label: 'Sympla · Eventos e inscrições do Templo Enkoji',
    href: EXTERNAL_LINKS.socialMedia.sympla,
    analyticsKey: 'socialMedia.sympla',
  },
] as const
