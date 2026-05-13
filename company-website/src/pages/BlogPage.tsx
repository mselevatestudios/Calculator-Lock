import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import { blogPosts } from '../data/content'

export function BlogPage() {
  return (
    <div className="space-y-12">
      <SectionHeading
        eyebrow="Blog"
        title="Product, design, and engineering insights"
        description="Practical strategies from our team to help your product organization deliver better outcomes."
      />

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <article key={post.slug} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <img src={post.image} alt={post.title} className="h-44 w-full object-cover" loading="lazy" />
            <div className="space-y-3 p-6">
              <p className="text-xs uppercase tracking-wide text-slate-500">{post.date}</p>
              <h3 className="text-lg font-semibold text-slate-900">{post.title}</h3>
              <p className="text-sm text-slate-600">{post.excerpt}</p>
              <Link className="inline-flex text-sm font-semibold text-brand-600 hover:text-brand-700" to={`/blog/${post.slug}`}>
                Read more {'->'}
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
