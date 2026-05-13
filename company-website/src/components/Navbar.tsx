import { Link, NavLink } from 'react-router-dom'
import { Button } from './Button'
import { companyTitle, googleMeetSchedulingUrl } from '../data/site'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/95 backdrop-blur">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Primary navigation">
        <div className="flex h-20 items-center justify-between">
          <Link to="/" aria-label={companyTitle} className="flex flex-col leading-none text-slate-900">
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.5em] text-brand-600">MS</span>
            <span className="text-base font-black tracking-[0.18em] sm:text-lg">ELEVATE STUDIO</span>
          </Link>
          <ul className="hidden items-center gap-6 md:flex">
            {links.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `text-sm font-medium transition ${isActive ? 'text-brand-600' : 'text-slate-600 hover:text-slate-900'}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="hidden md:block">
            <Button to={googleMeetSchedulingUrl}>Schedule Meeting</Button>
          </div>
        </div>
        <ul className="flex gap-5 overflow-x-auto pb-4 text-sm md:hidden">
          {links.map((item) => (
            <li key={item.to} className="shrink-0">
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `font-medium transition ${isActive ? 'text-brand-600' : 'text-slate-600 hover:text-slate-900'}`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
