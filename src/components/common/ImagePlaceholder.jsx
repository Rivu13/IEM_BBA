import { Image, Users, Building2 } from 'lucide-react'

const icons = { image: Image, people: Users, building: Building2 }

const tones = {
  brand: 'from-brand-600 via-brand-700 to-brand-900',
  accent: 'from-accent-400 via-accent-500 to-accent-700',
  ink: 'from-ink-500 via-ink-700 to-ink-900',
}

export default function ImagePlaceholder({ caption, icon = 'image', tone = 'brand', className = '' }) {
  const Icon = icons[icon] ?? Image
  return (
    <div
      className={`relative flex aspect-4/3 w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-br text-white/90 ${tones[tone]} ${className}`}
    >
      <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:16px_16px]" />
      <Icon size={40} className="relative opacity-80" strokeWidth={1.5} />
      {caption && <span className="relative px-4 text-center text-sm font-medium">{caption}</span>}
    </div>
  )
}
