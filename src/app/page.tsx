import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { BuddhismSection } from '@/components/sections/BuddhismSection'
import { CommunitySection } from '@/components/sections/CommunitySection'
import { FaqSection } from '@/components/sections/FaqSection'
import { GallerySection } from '@/components/sections/GallerySection'
import { HeroSection } from '@/components/sections/HeroSection'
import { HeroVideoShowcase } from '@/components/sections/HeroVideoShowcase'
import { HistorySection } from '@/components/sections/HistorySection'
import { MediaSection } from '@/components/sections/MediaSection'
import { MonksSection } from '@/components/sections/MonksSection'
import { RetreatsSection } from '@/components/sections/RetreatsSection'
import { ReviewsSection } from '@/components/sections/ReviewsSection'
import { ValuesSection } from '@/components/sections/ValuesSection'
import { VisitSection } from '@/components/sections/VisitSection'
import { getTempleGoogleData } from '@/lib/googlePlaces'

export default async function HomePage() {
  const googleData = await getTempleGoogleData()

  return (
    <>
      <Navbar />
      <main id="main-content" className="overflow-x-clip">
        <HeroSection />
        <HeroVideoShowcase />
        <VisitSection syncedWithGoogle={googleData.source === 'google'} />
        <HistorySection />
        <ValuesSection />
        <MonksSection />
        <BuddhismSection />
        <RetreatsSection />
        <GallerySection />
        <MediaSection />
        <ReviewsSection
          rating={googleData.rating}
          reviewCount={googleData.reviewCount}
          reviews={googleData.reviews}
        />
        <FaqSection />
        <CommunitySection />
      </main>
      <Footer />
    </>
  )
}
