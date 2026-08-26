import SectionHead from './SectionHead.jsx'
import Reveal from './Reveal.jsx'
import Button from './Button.jsx'
import { projects } from '../data/content.js'

export default function Projects() {
  return (
    <section id="projects" className="py-12 md:py-20 border-b border-[var(--border)]">
      <div className="max-w-[1120px] mx-auto px-6">
        <SectionHead
          eyebrow="Projects"
          title="Selected work."
          description="Six projects spanning hospital systems, utilities, and business sites."
        />

        <Reveal as="div" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="border border-[var(--border)] rounded-[var(--radius-md)] overflow-hidden bg-[var(--surface)] transition-[border-color,transform] duration-300 hover:border-[var(--border-strong)] hover:-translate-y-1">
      <div className="bg-[var(--bg-elevated)] relative overflow-hidden border-b border-[var(--border)]">
        <img src={project.image} alt={project.alt} className="w-full h-auto" />
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-2.5">
          <span className="font-mono text-[11px] uppercase tracking-wide text-[var(--accent)]">{project.category}</span>
          <span className="font-mono text-[11px] flex items-center gap-1.5 text-[var(--text-tertiary)]">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                project.statusVariant === 'private' ? 'bg-[var(--text-tertiary)]' : 'bg-[var(--success)]'
              }`}
            />
            {project.status}
          </span>
        </div>
        <h3 className="text-xl mb-2.5">{project.title}</h3>
        <p className="text-[14.5px] text-[var(--text-secondary)] mb-5">{project.description}</p>
        <div className="flex gap-2.5">
          {project.privateLabel && (
            <span className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] px-4 py-2.5 text-[13px] font-medium border border-[var(--border-strong)] text-[var(--text-primary)] opacity-50 cursor-default">
              {project.privateLabel}
            </span>
          )}
          {project.links.map((link) => (
            <Button
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener"
              variant={link.variant}
              size="sm"
            >
              {link.label}
            </Button>
          ))}
        </div>
      </div>
    </article>
  )
}
