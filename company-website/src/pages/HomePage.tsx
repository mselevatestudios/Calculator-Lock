import { useRef, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/Button'
import { PreviewCard } from '../components/PreviewCard'
import { SectionHeading } from '../components/SectionHeading'
import { impactMetrics, studioQuote, studioStrengths } from '../data/companyProfile'
import { blogPosts, portfolioProjects, services, testimonials } from '../data/content'
import { companyName, companyTitle, googleMeetSchedulingUrl } from '../data/site'

const heroCapabilities = ['UI/UX', 'Frontend', 'Backend', 'Flutter', 'DevOps', 'Digital Marketing', 'Android']

const heroHighlights = [
  {
    title: 'UI/UX Systems',
    description: 'User flows, prototypes, design systems, and polished product interfaces.',
  },
  {
    title: 'Apps & Platforms',
    description: 'Frontend, backend, Flutter, and Android delivery built to scale cleanly.',
  },
  {
    title: 'Launch & Growth',
    description: 'DevOps automation and digital marketing support for faster momentum.',
  },
]

export function HomePage() {
  const heroRef = useRef<HTMLElement | null>(null)

  const handleHeroPointerMove = (event: MouseEvent<HTMLElement>) => {
    const section = heroRef.current
    if (!section) {
      return
    }

    const bounds = section.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width) * 100
    const y = ((event.clientY - bounds.top) / bounds.height) * 100

    section.style.setProperty('--spotlight-x', `${x}%`)
    section.style.setProperty('--spotlight-y', `${y}%`)
  }

  const resetHeroPointer = () => {
    const section = heroRef.current
    if (!section) {
      return
    }

    section.style.setProperty('--spotlight-x', '50%')
    section.style.setProperty('--spotlight-y', '50%')
  }

  return (
    <div className="space-y-20">
      <section
        ref={heroRef}
        className="hero-surface relative overflow-hidden rounded-[2rem] px-6 py-16 text-white sm:px-10 lg:px-16"
        onMouseMove={handleHeroPointerMove}
        onMouseLeave={resetHeroPointer}
      >
        <div className="hero-grid absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="hero-orb absolute -left-12 top-0 h-60 w-60 rounded-full bg-cyan-400/20 blur-3xl" aria-hidden="true" />
        <div className="hero-orb absolute bottom-0 right-0 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl" aria-hidden="true" />

        <div className="relative grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)] lg:items-center">
          <div>
            <p className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-brand-100">
              {companyName}
            </p>
            <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
              End-to-end digital delivery for brands that want design, engineering, and growth in one studio.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-200">
              {companyTitle} builds high-converting UI/UX, scalable frontend and backend systems, Flutter and Android
              apps, DevOps pipelines, and digital marketing campaigns that help businesses launch and grow faster.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to={googleMeetSchedulingUrl}>Schedule Meeting</Button>
              <Button to="/portfolio" variant="secondary">View Portfolio</Button>
            </div>
            <p className="mt-4 text-sm text-brand-100/90">Opens Google Calendar with a Google Meet-ready session.</p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {heroCapabilities.map((capability) => (
                <li
                  key={capability}
                  className="rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm font-medium text-slate-100 backdrop-blur-sm"
                >
                  {capability}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative min-h-[360px]">
            <div className="absolute inset-0 rounded-[2rem] border border-white/12 bg-white/8 shadow-2xl shadow-slate-950/30 backdrop-blur-sm" />

            {heroHighlights.map((item, index) => (
              <article
                key={item.title}
                className={`hero-chip absolute rounded-3xl border border-white/12 bg-slate-950/45 p-5 shadow-xl shadow-slate-950/30 backdrop-blur-md ${
                  index === 0
                    ? 'left-4 top-5 max-w-[260px]'
                    : index === 1
                      ? 'right-4 top-20 max-w-[250px] hero-chip-delay'
                      : 'left-10 top-44 max-w-[250px] hero-chip-delay-2'
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-100">{item.title}</p>
                <p className="mt-3 text-sm leading-6 text-slate-200">{item.description}</p>
              </article>
            ))}

            <div className="absolute inset-x-4 bottom-4 rounded-[1.75rem] border border-white/12 bg-slate-950/60 p-6 backdrop-blur-md">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-100">Delivery Stack</p>
                  <p className="mt-2 text-lg font-semibold text-white">Creative execution with technical depth.</p>
                </div>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                  Google Meet Ready
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {heroCapabilities.map((capability) => (
                  <div
                    key={capability}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-100"
                  >
                    {capability}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Who we are"
            title="A focused digital partner for product, engineering, and growth"
            description="We work with startups, growing brands, and established businesses that want one reliable team to shape the user experience, build the technology, and support growth after launch."
            align="left"
          />
          <div className="space-y-4 text-base leading-7 text-slate-600">
            <p>
              {companyTitle} brings UI/UX design, frontend and backend engineering, Flutter and Android development,
              DevOps enablement, and digital marketing together in one workflow so projects stay aligned from idea to
              launch.
            </p>
            <p>
              Instead of splitting delivery across multiple vendors, we help teams move faster with clearer priorities,
              stronger execution, and digital experiences built around both user needs and business goals.
            </p>
          </div>
          <blockquote className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-lg leading-8 text-slate-700">"{studioQuote.quote}"</p>
            <footer className="mt-4 text-sm font-medium text-brand-700">
              {studioQuote.author} - {studioQuote.role}
            </footer>
          </blockquote>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {studioStrengths.map((item) => (
            <article key={item.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-600">{item.title}</p>
              <p className="mt-4 text-sm leading-7 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Impact"
          title="Numbers that reflect delivery momentum"
          description="A quick snapshot of the scale and variety of work we support across product design, development, and digital growth."
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {impactMetrics.map((metric) => (
            <article key={metric.label} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-4xl font-black tracking-tight text-slate-900">{metric.value}</p>
              <p className="mt-3 text-sm font-semibold uppercase tracking-[0.25em] text-brand-600">{metric.label}</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">{metric.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading eyebrow="Services" title="What we can help you with" />
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <PreviewCard key={service.title} category={service.icon} title={service.title} description={service.description} to="/services" />
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading eyebrow="Portfolio" title="Selected client work" />
        <div className="grid gap-6 md:grid-cols-3">
          {portfolioProjects.map((project) => (
            <article key={project.slug} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <img src={project.image} alt={project.title} className="h-40 w-full object-cover" loading="lazy" />
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">{project.category}</p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">{project.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-8">
        <SectionHeading eyebrow="Testimonials" title="Trusted by product leaders" />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {testimonials.map((item) => (
            <blockquote key={item.name} className="rounded-xl bg-slate-50 p-6">
              <p className="text-slate-700">"{item.quote}"</p>
              <footer className="mt-4 text-sm text-slate-500">{item.name} - {item.role}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading eyebrow="Blog" title="Insights from our team" />
        <div className="grid gap-6 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.slug} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{post.date}</p>
              <h3 className="mt-2 text-lg font-semibold text-slate-900">{post.title}</h3>
              <p className="mt-3 text-sm text-slate-600">{post.excerpt}</p>
              <Link to={`/blog/${post.slug}`} className="mt-4 inline-flex text-sm font-semibold text-brand-600 hover:text-brand-700">Read article {'->'}</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-brand-600 p-10 text-center text-white">
        <h2 className="text-3xl font-bold">Ready to build your next big product?</h2>
        <p className="mt-3 text-brand-100">Let us discuss your goals and craft a roadmap that delivers measurable results.</p>
        <div className="mt-6">
          <Button to="/contact" variant="secondary">Contact Us</Button>
        </div>
      </section>
    </div>
  )
}
