export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start'
  return (
    <div className={`flex flex-col gap-3 ${alignment}`}>
      {eyebrow && (
        <span className="text-sm font-semibold uppercase tracking-wider text-accent-600">{eyebrow}</span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink-800">{title}</h2>
      {description && <p className="max-w-2xl text-ink-500 leading-relaxed">{description}</p>}
      <span className="h-1 w-16 rounded-full bg-gradient-to-r from-brand-600 to-accent-500" />
    </div>
  )
}
