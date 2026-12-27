import { AboutIntro } from '@/components/about/about-intro'
import { Achievement } from '@/components/about/achievement'
import { BeyondCode } from '@/components/about/beyond-code'
import { ClosingNote } from '@/components/about/closing-note'
import { Projects } from '@/components/about/projects'
import { TechStack } from '@/components/about/tech-stack'

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative scroll-mt-4 overflow-hidden bg-grid">
      <div className="mx-auto flex max-w-6xl flex-col gap-24 px-5 py-20 md:gap-32 md:px-8 md:py-28">
        <AboutIntro />
        <TechStack />
        <Projects />
        <Achievement />
        <BeyondCode />
        <ClosingNote />
      </div>
    </section>
  )
}
