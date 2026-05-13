import { SectionHeading } from "../components/SectionHeading";
import {
  serviceExpertise,
  serviceProcess,
  standOutPoints,
} from "../data/companyProfile";
import { services } from "../data/content";

export function ServicesPage() {
  return (
    <div className="space-y-16">
      <SectionHeading
        eyebrow="Services"
        title="What we do"
        description="Detailed product, development, and growth services for businesses that want strategy, execution, and launch support from one team."
      />

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Development services"
          title="Design, engineering, mobile, DevOps, and marketing expertise"
          description="Each service area is built to support real business outcomes with clear deliverables and practical technology choices."
        />
        <div className="grid gap-6 xl:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-700">
                {service.icon}
              </span>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {service.description}
              </p>

              <div className="mt-6 grid gap-3">
                {service.details.map((detail) => (
                  <div
                    key={detail}
                    className="rounded-2xl bg-slate-50 px-4 py-4 text-sm leading-7 text-slate-700"
                  >
                    {detail}
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-600">
                  Tech stack
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {service.techStack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Our expertise"
          title="Detailed expertise across the full delivery cycle"
          description="We support the parts of digital execution that usually get split across different teams, making the full process easier to manage."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {serviceExpertise.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
            >
              <h3 className="text-xl font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {item.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.focus.map((focus) => (
                  <span
                    key={focus}
                    className="rounded-full bg-brand-50 px-3 py-2 text-xs font-semibold text-brand-700"
                  >
                    {focus}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="What makes us stand out"
          title="Why businesses choose to work with us"
          description="Our studio model is built for clients who want clarity, speed, and connected execution rather than disconnected service vendors."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {standOutPoints.map((point) => (
            <article
              key={point.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-slate-900">
                {point.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {point.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Process"
          title="From strategy to marketing"
          description="Our workflow is designed to move from product thinking into design, development, launch, and growth without losing momentum."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {serviceProcess.map((item) => (
            <article
              key={item.step}
              className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-600">
                {item.step}
              </p>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
