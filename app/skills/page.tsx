
import { SiteNav } from '@/components/site-nav'
import { TechStack } from '@/components/about/tech-stack'

export default function SkillsPage() {
  return (
    <>
      <SiteNav />
      <main className="mx-auto w-full max-w-5xl px-5 py-12 md:px-8 md:py-16" >
        <TechStack />
      </main>
    </>
  )
}
