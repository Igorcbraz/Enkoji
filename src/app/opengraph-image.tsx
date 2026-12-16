import { ImageResponse } from 'next/og'

import { SITE } from '@/data/site'

export const alt = SITE.title
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px',
        background:
          'radial-gradient(circle at 80% 42%, rgba(80, 100, 60, 0.16) 0%, rgba(245, 242, 234, 0) 52%), linear-gradient(135deg, #F5F2EA 0%, #ECE7DA 58%, #E4E9DC 100%)',
        color: '#27331D',
        fontFamily: 'Georgia, serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '18px',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: '#50643C',
          fontFamily: 'sans-serif',
        }}
      >
        <span>TEMPLO DO CÍRCULO LUMINOSO</span>
        <span>ITAPECERICA DA SERRA · SP</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div style={{ fontSize: '92px', fontWeight: 400, lineHeight: 0.98, color: '#354427' }}>
          Templo Enkoji
        </div>
        <div
          style={{
            fontSize: '38px',
            fontStyle: 'italic',
            color: '#806C64',
            lineHeight: 1.2,
          }}
        >
          O silêncio vivo da Mata Atlântica.
        </div>
        <div
          style={{
            fontSize: '22px',
            color: '#4F5A48',
            maxWidth: '760px',
            lineHeight: 1.5,
            fontFamily: 'sans-serif',
            marginTop: '8px',
          }}
        >
          Tradição Budista Japonesa Zen · Meditação, retiros e ensinamentos desde 2001.
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid rgba(80, 100, 60, 0.2)',
          paddingTop: '24px',
          fontSize: '18px',
          color: '#68564E',
          fontFamily: 'sans-serif',
        }}
      >
        <span>temploenkoji.org.br</span>
        <span style={{ color: '#50643C' }}>Fundado pelo Rev. Tensho Ohata</span>
      </div>
    </div>,
    {
      ...size,
    }
  )
}
