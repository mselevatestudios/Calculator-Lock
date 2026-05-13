import { Link } from 'react-router-dom'

type PreviewCardProps = {
  title: string
  description: string
  category?: string
  to?: string
}

export function PreviewCard({ title, description, category, to = '#' }: PreviewCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      {category ? <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">{category}</p> : null}
      <h3 className="mt-2 text-xl font-semibold text-slate-900">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
      <Link to={to} className="mt-4 inline-flex text-sm font-semibold text-brand-600 hover:text-brand-700">
        Learn more {'->'}
      </Link>
    </article>
  )
}
