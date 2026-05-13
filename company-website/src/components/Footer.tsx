import { Link } from 'react-router-dom'
import { companyName } from '../data/site'

const footerLinks = [
  { label: 'Privacy', to: '#' },
  { label: 'Terms', to: '#' },
  { label: 'Support', to: '/contact' },
]

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-200">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="text-lg font-semibold uppercase tracking-[0.22em]">{companyName}</p>
          <p className="mt-1 max-w-xl text-sm text-slate-400">
            UI/UX, frontend, backend, Flutter, Android, DevOps, and digital marketing services for modern businesses.
          </p>
        </div>
        <div className="flex gap-6 text-sm">
          {footerLinks.map((link) => (
            <Link key={link.label} to={link.to} className="transition hover:text-white">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
