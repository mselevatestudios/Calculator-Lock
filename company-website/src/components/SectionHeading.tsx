type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  align?: 'center' | 'left'
  theme?: 'light' | 'dark'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  theme = 'light',
}: SectionHeadingProps) {
  const isDark = theme === 'dark'
  const alignmentClass = align === 'left' ? 'text-left mx-0' : 'mx-auto text-center'

  return (
    <header className={`max-w-2xl ${alignmentClass}`}>
      {eyebrow ? (
        <p className={`text-sm font-semibold uppercase tracking-wide ${isDark ? 'text-brand-100' : 'text-brand-600'}`}>
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`mt-2 text-3xl font-bold tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
        {title}
      </h2>
      {description ? (
        <p className={`mt-3 text-base leading-7 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{description}</p>
      ) : null}
    </header>
  )
}
