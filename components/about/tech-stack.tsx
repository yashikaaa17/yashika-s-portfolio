import { RetroWindow } from '@/components/about/retro-window'
import { SectionHeading } from '@/components/about/section-heading'
import { cn } from '@/lib/utils'

const STACK = [
  {
    folder: 'programming/',
    tone: 'primary' as const,
    items: [
      { name: 'Python', tag: 'py' },
      { name: 'Java', tag: 'jv' },
      { name: 'C++', tag: 'c++' },
    ],
  },
  {
    folder: 'web_dev/',
    tone: 'sky' as const,
    items: [
      { name: 'HTML', tag: '</>' },
      { name: 'CSS', tag: '{ }' },
      { name: 'JavaScript', tag: 'js' },
    ],
  },
  {
    folder: 'backend_and_db/',
    tone: 'ink' as const,
    items: [
      { name: 'Node.js', tag: 'nd' },
      { name: 'Express.js', tag: 'ex' },
      { name: 'MongoDB', tag: 'db' },
    ],
  },
  {
    folder: 'python_libraries/',
    tone: 'primary' as const,
    items: [
      { name: 'NumPy', tag: 'np' },
      { name: 'Pandas', tag: 'pd' },
      { name: 'Matplotlib', tag: 'plt' },
    ],
  },
]

const TILTS = ['lg:-rotate-1', 'lg:rotate-1', 'lg:rotate-1', 'lg:-rotate-1']

export function TechStack() {
  return (
    <section aria-labelledby="skills-title" id="skills" className="flex scroll-mt-8 flex-col gap-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <SectionHeading id="skills-title" label="~/tech_stack" title="Languages I've been playing around with" />
        <p className="max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
          {
            "I've learned these and I'm still exploring, practising and strengthening my understanding of each one. "
          }
          <span className="font-hand text-xl text-primary">{'(not an expert, just very curious!)'}</span>
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {STACK.map((group, i) => (
          <RetroWindow
            key={group.folder}
            title={group.folder}
            tone={group.tone}
            className={cn('transition-transform duration-300 hover:-translate-y-1 hover:rotate-0', TILTS[i])}
          >
            <ul className="grid grid-cols-3 gap-3">
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="group flex flex-col items-center gap-2 rounded-sm p-2 text-center transition-colors hover:bg-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-12 items-center justify-center rounded-sm border-2 border-ink bg-card font-mono text-sm font-bold text-primary shadow-hard-sm transition-transform group-hover:-rotate-6"
                  >
                    {item.tag}
                  </span>
                  <span className="text-sm font-medium">{item.name}</span>
                </li>
              ))}
            </ul>
          </RetroWindow>
        ))}
      </div>
    </section>
  )
}
