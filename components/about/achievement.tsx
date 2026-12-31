
import { Award } from 'lucide-react'
import { PixelArt } from '@/components/pixel-art'

export function Achievement() {
  const achievements = [
    {
      title: 'Techstorm 2.0 — Top 5',
      description:
        'Secured 5th place among 100 participants in my college hackathon, Techstorm 2.0.',
      label: '5th place',
      detail: '100 participants',
      icon: 'trophy',
    },
    {
      title: 'Python Programming — Wabbithire',
      description:
        'Successfully completed a Python programming course with Wabbithire.',
      label: 'Certification',
      detail: 'August 2025',
      icon: 'certificate',
    },
  ]

  return (
    <section
      aria-label="Achievements and certifications"
      className="grid gap-10 md:grid-cols-2"
    >
      {achievements.map((achievement) => (
        <div
          key={achievement.title}
          className="group overflow-hidden rounded-md border-2 border-ink bg-primary text-primary-foreground shadow-[8px_8px_0_0_var(--ink)] transition-transform duration-300 hover:-translate-y-1"
        >
          <div className="flex items-center justify-between border-b-2 border-ink bg-ink px-3 py-1.5">
            <span className="font-mono text-xs tracking-wide">
              notification.exe
            </span>
            <span className="font-mono text-xs">[ x ]</span>
          </div>

          <div className="flex flex-col items-start gap-5 p-6">
            <span className="flex size-20 shrink-0 items-center justify-center rounded-md border-2 border-ink bg-card text-primary shadow-hard transition-transform group-hover:-rotate-6">
              {achievement.icon === 'trophy' ? (
                <PixelArt shape="trophy" pixel={6} />
              ) : (
                <Award className="size-10" />
              )}
            </span>

            <div className="flex flex-col gap-2">
              <p className="font-mono text-xs uppercase tracking-widest text-sky">
                {'>> achievement unlocked'}
              </p>

              <h2 className="text-balance text-2xl font-bold tracking-tight">
                {achievement.title}
              </h2>

              <p className="leading-relaxed text-primary-foreground/90">
                {achievement.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                <span className="rounded-full border-2 border-ink bg-card px-3 py-1 text-sm font-bold text-ink">
                  {achievement.label}
                </span>
                <span className="rounded-full border-2 border-ink bg-sky px-3 py-1 text-sm font-medium text-ink">
                  {achievement.detail}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}
