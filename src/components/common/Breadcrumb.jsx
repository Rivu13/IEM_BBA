import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

export default function Breadcrumb({ trail }) {
  return (
    <nav className="flex flex-wrap items-center gap-1.5 text-sm text-white/80">
      <Link to="/" className="flex items-center gap-1 hover:text-white transition-colors">
        <Home size={14} />
        Home
      </Link>
      {trail.map((item, idx) => (
        <span key={idx} className="flex items-center gap-1.5">
          <ChevronRight size={14} className="text-white/50" />
          {item.path ? (
            <Link to={item.path} className="hover:text-white transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-white font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}
