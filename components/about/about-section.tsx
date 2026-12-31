
import { AboutIntro } from '@/components/about/about-intro'
import { Achievement } from '@/components/about/achievement'
import { BeyondCode } from '@/components/about/beyond-code'

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-hidden bg-grid"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-5 py-12 md:gap-20 md:px-8 md:py-16">
        <AboutIntro />
        <Achievement />
        <BeyondCode />
      </div>
    </section>
  )
}
