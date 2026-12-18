import { Analytics } from '@vercel/analytics/react'
import { landingContent } from '../content/landing'
import { AppPreviewSection } from '../components/landing/AppPreviewSection'
import { FeaturesSection } from '../components/landing/FeaturesSection'
import { FinalCtaSection } from '../components/landing/FinalCtaSection'
import { HeroSection } from '../components/landing/HeroSection'
import { HowItWorksSection } from '../components/landing/HowItWorksSection'
import { PhilosophySection } from '../components/landing/PhilosophySection'
import { ProblemSection } from '../components/landing/ProblemSection'
import { SafetySection } from '../components/landing/SafetySection'
import { ScenariosSection } from '../components/landing/ScenariosSection'
import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import { useKitRuntime } from '../hooks/useKitRuntime'

export function App() {
  useKitRuntime()

  return (
    <>
      <a className="skip-link" href="#main">
        {landingContent.a11y.skipLink}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <HeroSection />
        <ProblemSection />
        <PhilosophySection />
        <FeaturesSection />
        <HowItWorksSection />
        <AppPreviewSection />
        <ScenariosSection />
        <SafetySection />
        {/* Лист ожидания — в <main>, чтобы skip-link и навигация по ориентирам вели к форме.
            Вместе с футером ниже это один тёмный финальный экран. */}
        <FinalCtaSection />
      </main>
      <Footer />
      {/* Vercel Web Analytics: просмотры страниц, без cookies; данные — в дашборде проекта на Vercel */}
      <Analytics />
    </>
  )
}
