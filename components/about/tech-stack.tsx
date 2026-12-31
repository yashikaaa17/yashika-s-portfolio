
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
    folder: 'frontend/',
    tone: 'sky' as const,
    items: [
      { name: 'HTML', tag: '</>' },
      { name: 'CSS', tag: '{ }' },
      { name: 'JavaScript', tag: 'js' },
    ],
  },
  {
    folder: 'backend/',
    tone: 'ink' as const,
    items: [
      { name: 'Node.js', tag: 'nd' },
      { name: 'Express.js', tag: 'ex' },
    ],
  },
  {
    folder: 'database/',
    tone: 'primary' as const,
    items: [
      { name: 'MongoDB', tag: 'db' },
    ],
  },
  {
    folder: 'python_libraries/',
    tone: 'sky' as const,
    items: [
      { name: 'NumPy', tag: 'np' },
      { name: 'Pandas', tag: 'pd' },
      { name: 'Matplotlib', tag: 'plt' },
    ],
  },
  {
    folder: 'developer_tools/',
    tone: 'ink' as const,
    items: [
      { name: 'Git', tag: 'git' },
      { name: 'GitHub', tag: 'gh' },
      { name: 'VS Code', tag: 'vsc' },
    ],
  },
]

export function TechStack() {
  return (
    <section
      aria-labelledby="skills-title"
      id="skills"
      className="flex flex-col gap-6"
    >
      <div className="flex flex-col gap-2">
        <SectionHeading
          id="skills-title"
          label="~/tech_stack"
          title="My developer toolkit"
        />

        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
          Languages, frameworks, libraries and tools I've been learning
          and building with.
          <span className="font-hand text-lg text-primary">
            {' (always learning something new!)'}
          </span>
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STACK.map((group) => (
          <RetroWindow
            key={group.folder}
            title={group.folder}
            tone={group.tone}
            className="h-full"
          >
            <ul className="grid grid-cols-3 gap-2">
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="group flex flex-col items-center gap-1.5 rounded-sm p-1.5 text-center transition-colors hover:bg-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-10 items-center justify-center rounded-sm border-2 border-ink bg-card font-mono text-xs font-bold text-primary shadow-hard-sm transition-transform group-hover:-rotate-6"
                  >
                    {item.tag}
                  </span>

                  <span className="text-xs font-medium">
                    {item.name}
                  </span>
                </li>
              ))}
            </ul>
          </RetroWindow>
        ))}
      </div>
    </section>
  )
}
