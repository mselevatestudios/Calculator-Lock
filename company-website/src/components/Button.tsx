import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type ButtonProps = {
  to: string
  children: ReactNode
  variant?: 'primary' | 'secondary'
}

export function Button({ to, children, variant = 'primary' }: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200'
  const styleMap = {
    primary: 'bg-brand-600 text-white hover:bg-brand-700 shadow-lg shadow-brand-600/20',
    secondary: 'bg-white text-slate-900 ring-1 ring-slate-200 hover:bg-slate-100',
  }
  const className = `${baseStyles} ${styleMap[variant]}`
  const isExternal = to.startsWith('http://') || to.startsWith('https://')

  if (isExternal) {
    return (
      <a className={className} href={to} target="_blank" rel="noreferrer">
        {children}
      </a>
    )
  }

  return (
    <Link className={className} to={to}>
      {children}
    </Link>
  )
}
