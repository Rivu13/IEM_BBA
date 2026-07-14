import { Link } from 'react-router-dom'
import { MapPin, Phone } from 'lucide-react'
import footer from '../data/footer.json'
import contact from '../data/contact.json'
import SocialIcon from '../components/common/SocialIcon'

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-ink-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-700 font-display text-xs font-bold text-white">
              IEM
            </span>
            <span className="font-display text-sm font-semibold text-white">Department of BBA</span>
          </div>
          <p className="text-sm leading-relaxed text-ink-400">{footer.about}</p>
          <div className="flex gap-3 pt-1">
            {contact.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-ink-300 transition-colors hover:bg-brand-700 hover:text-white"
              >
                <SocialIcon name={s.label} size={16} />
              </a>
            ))}
          </div>
        </div>

        {footer.linkGroups.map((group) => (
          <div key={group.heading} className="flex flex-col gap-3">
            <h4 className="font-display text-sm font-semibold text-white">{group.heading}</h4>
            <ul className="flex flex-col gap-2">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-sm text-ink-400 transition-colors hover:text-accent-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="flex flex-col gap-3">
          <h4 className="font-display text-sm font-semibold text-white">Get in Touch</h4>
          <div className="flex items-start gap-2 text-sm text-ink-400">
            <MapPin size={16} className="mt-0.5 shrink-0" />
            <span>
              {contact.address.line1}, {contact.address.line2}, {contact.address.line3}
            </span>
          </div>
          {contact.phones.map((p) => (
            <a key={p.value} href={`tel:${p.value}`} className="flex items-center gap-2 text-sm text-ink-400 hover:text-accent-300">
              <Phone size={16} className="shrink-0" />
              {p.value}
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-5 text-center text-xs text-ink-500">{footer.copyright}</div>
    </footer>
  )
}
