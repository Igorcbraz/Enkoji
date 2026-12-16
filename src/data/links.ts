export const EXTERNAL_LINKS = {
  socialMedia: {
    instagram: 'https://www.instagram.com/temploenkoji/',
    facebook: 'https://www.facebook.com/Templo-Enkoji-702093283924657',
    whatsapp:
      'https://api.whatsapp.com/send?phone=5511913529667&text=Ol%C3%A1,%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20a%20visita%C3%A7%C3%A3o%20e%20hor%C3%A1rios%20do%20Templo%20Enkoji.',
    whatsappRetreats:
      'https://api.whatsapp.com/send?phone=5511913529667&text=Ol%C3%A1,%20gostaria%20de%20entrar%20na%20lista%20de%20aviso%20para%20os%20pr%C3%B3ximos%20retiros%20e%20viv%C3%AAncias%20no%20Templo%20Enkoji.',
    youtube: 'https://www.youtube.com/@enkojitemplo',
    mapsReview: 'https://g.page/r/CbW4barwEzszEBM/review',
    tripadvisor:
      'https://www.tripadvisor.com.br/Attraction_Review-g1731604-d23559127-Reviews-Templo_Enkoji-Itapecerica_da_Serra_State_of_Sao_Paulo.html',
    shop: 'https://www.enkoji.com.br/',
    email: 'mailto:temploenkoji@gmail.com',
  },
  track: {
    waze: 'https://ul.waze.com/ul?place=ChIJhUh0Wn6yz5QRtbhtqvATOzM&ll=-23.74567900%2C-46.86607150&navigate=yes&utm_campaign=default&utm_source=waze_website&utm_medium=lm_share_location',
    maps: 'https://g.page/r/CbW4barwEzszEBM',
  },
  schedule: 'https://www.instagram.com/temploenkoji/',
  retreat: 'https://lp.temploenkoji.org.br/',
  joinUs: 'https://linktr.ee/temploenkoji',
} as const

export type SocialChannelId =
  'instagram' | 'facebook' | 'whatsapp' | 'youtube' | 'email' | 'maps' | 'waze' | 'linktree'

export interface SocialChannel {
  id: SocialChannelId
  label: string
  href: string
  analyticsKey: string
}

export const SOCIAL_CHANNELS: readonly SocialChannel[] = [
  {
    id: 'instagram',
    label: 'Instagram do Templo Enkoji',
    href: EXTERNAL_LINKS.socialMedia.instagram,
    analyticsKey: 'socialMedia.instagram',
  },
  {
    id: 'facebook',
    label: 'Facebook do Templo Enkoji',
    href: EXTERNAL_LINKS.socialMedia.facebook,
    analyticsKey: 'socialMedia.facebook',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp do Templo Enkoji',
    href: EXTERNAL_LINKS.socialMedia.whatsapp,
    analyticsKey: 'socialMedia.whatsapp',
  },
  {
    id: 'youtube',
    label: 'YouTube do Templo Enkoji',
    href: EXTERNAL_LINKS.socialMedia.youtube,
    analyticsKey: 'socialMedia.youtube',
  },
  {
    id: 'email',
    label: 'Enviar e-mail para o Templo Enkoji',
    href: EXTERNAL_LINKS.socialMedia.email,
    analyticsKey: 'socialMedia.email',
  },
  {
    id: 'maps',
    label: 'Abrir localização no Google Maps',
    href: EXTERNAL_LINKS.track.maps,
    analyticsKey: 'track.maps',
  },
  {
    id: 'waze',
    label: 'Abrir rota no Waze',
    href: EXTERNAL_LINKS.track.waze,
    analyticsKey: 'track.waze',
  },
  {
    id: 'linktree',
    label: 'Todos os links oficiais do Templo Enkoji',
    href: EXTERNAL_LINKS.joinUs,
    analyticsKey: 'joinUs',
  },
] as const
