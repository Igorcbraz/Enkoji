import Image from 'next/image'

import logoImg from '@/assets/images/logo.png'
import { cn } from '@/lib/cn'

interface EnkojiLogoProps {
  className?: string
  priority?: boolean
  tone?: 'moss' | 'light'
}

/**
 * Renders the authentic original Templo Enkoji logo (`src/assets/images/logo.png`).
 * Because the original PNG artwork is white/pale-sage on transparent, `tone="moss"` uses
 * CSS color-matrix / brightness+sepia+hue tinting over the real original raster so the
 * exact calligraphy and Enso brushstrokes remain 100% faithful on light Washi surfaces.
 */
export function EnkojiLogo({ className, priority = false, tone = 'moss' }: EnkojiLogoProps) {
  return (
    <Image
      src={logoImg}
      alt="Logo original do Templo Enkoji"
      priority={priority}
      sizes="(max-width: 768px) 128px, 156px"
      className={cn(
        'h-auto w-auto select-none object-contain transition-opacity duration-300',
        tone === 'moss'
          ? 'brightness-[0.34] contrast-[1.25] sepia-[0.25] hue-rotate-[42deg] saturate-[1.35]'
          : '',
        className
      )}
    />
  )
}
