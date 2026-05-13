import { useMemo, useState } from 'react'
import { SectionHeading } from '../components/SectionHeading'
import { portfolioProjects } from '../data/content'

export function PortfolioPage() {
  const [activeSlug, setActiveSlug] = useState<string | null>(null)
  const activeProject = useMemo(
    () => portfolioProjects.find((project) => project.slug === activeSlug) ?? null,
    [activeSlug],
  )

  return (
    <div className="space-y-12">
      <SectionHeading
        eyebrow="Portfolio"
        title="Projects we are proud of"
        description="A curated set of recent engagements across SaaS, healthcare, and commerce."
      />

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {portfolioProjects.map((project) => (
          <article key={project.slug} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <img src={project.image} alt={project.title} className="h-48 w-full object-cover" loading="lazy" />
            <div className="space-y-3 p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">{project.category}</p>
              <h3 className="text-lg font-semibold text-slate-900">{project.title}</h3>
              <p className="text-sm text-slate-600">{project.description}</p>
              <button type="button" className="text-sm font-semibold text-brand-600 hover:text-brand-700" onClick={() => setActiveSlug(project.slug)}>
                View details
              </button>
            </div>
          </article>
        ))}
      </section>

      {activeProject ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-8">
          <h3 className="text-2xl font-semibold text-slate-900">{activeProject.title}</h3>
          <p className="mt-2 text-sm font-medium uppercase tracking-wide text-brand-600">{activeProject.category}</p>
          <p className="mt-4 text-slate-600">{activeProject.description} This engagement focused on measurable outcomes, scalable architecture, and long-term maintainability.</p>
          <button type="button" className="mt-6 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700" onClick={() => setActiveSlug(null)}>
            Close
          </button>
        </section>
      ) : null}
    </div>
  )
}
