import { FileCode2 } from 'lucide-react'
import { SectionHeading } from '@/components/about/section-heading'
import { cn } from '@/lib/utils'

const PROJECTS = [
  {
    file: 'ai_wardrobe/',
    title: 'AI Wardrobe',
    description:
      'A wardrobe and styling web project that explores combining technology with personal fashion and outfit discovery.',
    tags: ['web project', 'fashion + tech'],
    tilt: 'lg:-rotate-1',
  },
  {
    file: 'backend_dev/',
    title: 'Backend Development',
    description:
      'Hands-on experience working with Node.js, Express.js, MongoDB Atlas, database schemas and backend development.',
    tags: ['Node.js', 'Express.js', 'MongoDB Atlas', 'schemas'],
    tilt: 'lg:translate-y-6',
  },
  {
    file: 'quantum_llm/',
    title: 'Quantum + LLM Project',
    description:
      'Academic project exposure involving Symmetry-Protected Quantum Neural Network Adapters for Parameter-Efficient LLM Fine-Tuning.',
    tags: ['academic', 'quantum NNs', 'LLM fine-tuning'],
    tilt: 'lg:rotate-1',
  },
]

export function Projects() {
  return (
    <section aria-labelledby="projects-title" id="projects" className="flex scroll-mt-8 flex-col gap-10">
      <SectionHeading
        id="projects-title"
        label="~/projects"
        title="From ideas to actual projects"
        note="things I've actually built (and debugged)"
      />

      <ul className="grid gap-8 md:grid-cols-3 md:gap-6">
        {PROJECTS.map((project, i) => (
          <li key={project.file} className={cn('transition-transform duration-300 hover:-translate-y-1', project.tilt)}>
            <article className="relative flex h-full flex-col">
              <span className="relative z-10 -mb-0.5 w-fit rounded-t-md border-2 border-b-0 border-ink bg-secondary px-3 py-1 font-mono text-xs">
                {project.file}
              </span>
              <div className="flex flex-1 flex-col gap-4 rounded-md rounded-tl-none border-2 border-ink bg-card p-5 shadow-hard">
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-sm border-2 border-ink bg-primary text-primary-foreground">
                    <FileCode2 className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{`#0${i + 1}`}</span>
                </div>
                <h3 className="text-xl font-bold tracking-tight">{project.title}</h3>
                <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-2" aria-label={`${project.title} topics`}>
                  {project.tags.map((tag) => (
                    <li key={tag} className="rounded-full border-2 border-ink px-2.5 py-0.5 text-xs font-medium">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
