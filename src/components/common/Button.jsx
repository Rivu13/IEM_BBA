import { Link } from 'react-router-dom'

const variants = {
  primary: 'bg-brand-700 text-white hover:bg-brand-800 shadow-lg shadow-brand-700/20',
  accent: 'bg-accent-500 text-white hover:bg-accent-600 shadow-lg shadow-accent-500/25',
  outline: 'border-2 border-brand-700 text-brand-700 hover:bg-brand-700 hover:text-white',
  ghost: 'text-ink-600 hover:text-brand-700',
}

export default function Button({ to, href, onClick, children, variant = 'primary', className = '', ...rest }) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button onClick={onClick} className={classes} {...rest}>
      {children}
    </button>
  )
}
