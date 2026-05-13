import { LandingNav } from '@/components/landing-nav'
import { HeroSection } from '@/components/hero-section'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <LandingNav />
      <HeroSection />
    </main>
  )
}
