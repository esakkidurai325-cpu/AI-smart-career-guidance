import { SiteHeader } from '@/components/landing/site-header'
import { SiteFooter } from '@/components/landing/site-footer'
import { Hero } from '@/components/landing/hero'
import { About, FinalCta, HowItWorks, ModulesGrid, StatsStrip } from '@/components/landing/sections'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <StatsStrip />
        <HowItWorks />
        <ModulesGrid />
        <About />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  )
}
