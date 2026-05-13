import { Link, useParams } from 'react-router-dom'
import { blogPosts } from '../data/content'

export function BlogPostPage() {
  const { slug } = useParams()
  const post = blogPosts.find((item) => item.slug === slug)

  if (!post) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <h1 className="text-3xl font-bold text-slate-900">Post not found</h1>
        <Link to="/blog" className="mt-4 inline-flex text-sm font-semibold text-brand-600 hover:text-brand-700">Back to blog</Link>
      </section>
    )
  }

  return (
    <article className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
      <p className="text-sm uppercase tracking-wide text-slate-500">{post.date}</p>
      <h1 className="text-4xl font-bold tracking-tight text-slate-900">{post.title}</h1>
      <img src={post.image} alt={post.title} className="h-72 w-full rounded-xl object-cover" loading="lazy" />
      <p className="leading-7 text-slate-700">{post.content}</p>
      <Link to="/blog" className="inline-flex text-sm font-semibold text-brand-600 hover:text-brand-700">Back to all posts</Link>
    </article>
  )
}
