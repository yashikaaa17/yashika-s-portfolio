
import { Mail, ExternalLink, ArrowUpRight } from 'lucide-react'

export function ContactSection() {
  return (
    <section id="contact" className="relative mx-auto w-full max-w-6xl px-4 py-20">
      <div className="border-2 border-ink bg-card p-6 shadow-[6px_6px_0px_0px_var(--color-ink)] md:p-10">
        <p className="mb-3 font-mono text-xs text-primary">
          C:\&gt; contact.exe
        </p>

        <h2 className="mb-4 font-display text-4xl font-bold text-ink md:text-5xl">
          Let's get in touch!
        </h2>

        <p className="mb-8 max-w-xl text-muted-foreground">
          Have an opportunity, a project idea, or just want to connect?
          I'd love to hear from you!
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="https://www.linkedin.com/in/yashika-choudharybmu/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-ink bg-primary px-5 py-3 font-mono text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-1"
          >
            <ExternalLink size={18} />
            LinkedIn
            <ArrowUpRight size={16} />
          </a>

          <a
            href="mailto:yashika.choudhary.25cse@bmu.edu.in"
            className="inline-flex items-center gap-2 border-2 border-ink bg-secondary px-5 py-3 font-mono text-sm font-bold text-ink transition-transform hover:-translate-y-1"
          >
            <Mail size={18} />
            Email Me
            <ArrowUpRight size={16} />
          </a>
        </div>

        <p className="mt-10 font-hand text-lg text-primary">
          always open to learning, building & connecting ✦
        </p>
      </div>
    </section>
  )
}
