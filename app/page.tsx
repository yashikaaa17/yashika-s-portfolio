import { AboutSection } from '@/components/about/about-section'
import { Hero } from '@/components/hero'
import { SiteNav } from '@/components/site-nav'

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <AboutSection />
      </main>
    </>
  )
}
