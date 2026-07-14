import { Phone } from 'lucide-react'
import nav from '../data/nav.json'

export default function TopBar() {
  const { topBar } = nav
  return (
    <div className="bg-brand-800 px-4 py-2 text-center text-xs font-medium text-white sm:text-sm">
      <a href={`tel:${topBar.phone}`} className="inline-flex items-center gap-2 hover:text-accent-200 transition-colors">
        <Phone size={14} className="shrink-0" />
        <span>{topBar.message}</span>
      </a>
    </div>
  )
}
