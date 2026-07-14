export default function Card({ children, className = '', hover = true }) {
  return (
    <div
      className={`rounded-2xl border border-ink-100 bg-white p-6 shadow-sm transition-all duration-300 ${
        hover ? 'hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5 hover:border-brand-200' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}
