import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { BuddhismSection } from '@/components/sections/BuddhismSection'
import { CommunitySection } from '@/components/sections/CommunitySection'
import { GallerySection } from '@/components/sections/GallerySection'
import { HeroSection } from '@/components/sections/HeroSection'
import { HistorySection } from '@/components/sections/HistorySection'
import { MonksSection } from '@/components/sections/MonksSection'
import { ValuesSection } from '@/components/sections/ValuesSection'
import { VisitSection } from '@/components/sections/VisitSection'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="overflow-x-clip">
        <HeroSection />
        <VisitSection />
        <HistorySection />
        <ValuesSection />
        <MonksSection />
        <BuddhismSection />
        <GallerySection />
        <CommunitySection />
      </main>
      <Footer />
    </>
  )
}
