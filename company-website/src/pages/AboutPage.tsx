import { SectionHeading } from '../components/SectionHeading'
import { coreValues, companyStory, impactMetrics, missionVisionValues, studioQuote } from '../data/companyProfile'
import { team, testimonials } from '../data/content'
import { companyTitle } from '../data/site'

export function AboutPage() {
  return (
    <div className="space-y-16">
      <section className="space-y-6">
        <SectionHeading
          eyebrow="About us"
          title="Our story, mission, values, and the way we build"
          description={`${companyTitle} is a technology-focused studio built to help businesses create better digital products and stronger online growth with one connected team.`}
        />
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="space-y-4 text-base leading-8 text-slate-600">
            <p>
              We combine UI/UX thinking, frontend and backend engineering, Flutter and Android development, DevOps,
              and digital marketing into a practical delivery model that keeps product direction and execution aligned.
            </p>
            <p>
              Our work is built for teams that need more than isolated design files or code handoffs. We help shape
              the product, build the system, support the launch, and improve performance over time.
            </p>
          </div>
          <blockquote className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-lg leading-8 text-slate-700">"{studioQuote.quote}"</p>
            <footer className="mt-5 text-sm font-medium text-brand-700">
              {studioQuote.author} - {studioQuote.role}
            </footer>
          </blockquote>
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Our story"
          title="How the studio grew into an end-to-end delivery partner"
          description="Our journey has been shaped by one core belief: digital work gets better when strategy, design, engineering, and growth are connected."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {companyStory.map((chapter, index) => (
            <article key={chapter.title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">0{index + 1}</p>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">{chapter.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{chapter.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Mission, vision, and values"
          title="The principles that shape every engagement"
          description="We want every project to feel clear, collaborative, and ready to scale, not just visually impressive."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {missionVisionValues.map((item) => (
            <article key={item.title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Core values"
          title="What clients can expect when they work with us"
          description="These values influence how we plan projects, review quality, collaborate with teams, and define success."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {coreValues.map((value) => (
            <article key={value.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">{value.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-[2rem] bg-slate-900 px-6 py-12 text-white sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Studio impact"
          title="Projects, partners, and user reach"
          description="A quick view of the scale we support across digital product delivery and launch-focused execution."
          theme="dark"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {impactMetrics.map((metric) => (
            <article key={metric.label} className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <p className="text-4xl font-black tracking-tight text-white">{metric.value}</p>
              <p className="mt-3 text-sm font-semibold uppercase tracking-[0.25em] text-brand-100">{metric.label}</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">{metric.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Partner quotes"
          title="What clients value most in our work"
          description="The feedback we hear most often is about clarity, speed, and the confidence that comes from consistent execution."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((item) => (
            <blockquote key={item.name} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <p className="text-lg leading-8 text-slate-700">"{item.quote}"</p>
              <footer className="mt-5 text-sm text-slate-500">
                <span className="font-semibold text-slate-800">{item.name}</span> - {item.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading eyebrow="Leadership" title="Meet the team" />
        <div className="grid gap-6 md:grid-cols-3">
          {team.map((member) => (
            <article key={member.name} className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
              <img src={member.photo} alt={member.name} className="mx-auto h-28 w-28 rounded-full object-cover" loading="lazy" />
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{member.name}</h3>
              <p className="text-sm font-medium text-brand-600">{member.role}</p>
              <p className="mt-2 text-sm text-slate-600">{member.bio}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
