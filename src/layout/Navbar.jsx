import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, Search, X } from 'lucide-react'
import nav from '../data/nav.json'
import MobileMenu from './MobileMenu'
import DropdownItem from './DropdownItem'
import iemLogo from '../assets/images/iem_logo.png'
import uemLogo from '../assets/images/uem_logo.png'

function flattenSearchIndex() {
  const index = []
  function walk(sub, group) {
    if (sub.path) index.push({ label: sub.label, path: sub.path, group })
    sub.children?.forEach((child) => walk(child, group))
  }
  nav.items.forEach((item) => {
    if (item.path) index.push({ label: item.label, path: item.path })
    item.dropdown?.forEach((sub) => walk(sub, item.label))
  })
  return index
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const closeTimer = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()
  const searchIndex = useMemo(flattenSearchIndex, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setSearchOpen(false)
    setQuery('')
    setOpenDropdown(null)
  }, [location.pathname])

  const results = query.trim()
    ? searchIndex.filter((entry) => entry.label.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 8)
    : []

  function handleEnter(label) {
    clearTimeout(closeTimer.current)
    setOpenDropdown(label)
  }
  function handleLeave() {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 150)
  }

  return (
    <header className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? 'shadow-lg shadow-ink-900/5' : ''}`}>
      {/* Brand row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-3">
          <img src={iemLogo} alt="IEM Logo" className="h-14 w-auto shrink-0 object-contain sm:h-16" />
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-display text-base font-semibold text-ink-800">{nav.brand.title}</span>
            <span className="text-xs text-ink-400">{nav.brand.leftLogoSub}</span>
          </span>
        </Link>

        <span className="font-display hidden text-center text-lg font-semibold text-brand-800 md:block">
          {nav.brand.title}
        </span>

        <div className="flex items-center gap-3">
          <span className="hidden flex-col items-end leading-tight lg:flex">
            <span className="font-display text-sm font-semibold text-ink-800">{nav.brand.rightLogoText}</span>
            <span className="text-xs text-ink-400">{nav.brand.rightLogoSub}</span>
          </span>
          <img src={uemLogo} alt="UEM Logo" className="h-14 w-auto shrink-0 object-contain sm:h-16" />
        </div>
      </div>

      {/* Nav row */}
      <nav className="bg-ink-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
          <ul className="hidden items-stretch lg:flex">
            {nav.items.map((item) => {
              const isActive = item.path
                ? location.pathname === item.path
                : location.pathname.startsWith(item.basePath)
              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.dropdown && handleEnter(item.label)}
                  onMouseLeave={() => item.dropdown && handleLeave()}
                >
                  {item.path ? (
                    <NavLink
                      to={item.path}
                      className={`flex items-center gap-1 px-4 py-3.5 text-sm font-semibold uppercase tracking-wide transition-colors ${
                        isActive ? 'text-accent-400' : 'text-white/85 hover:text-accent-300'
                      }`}
                    >
                      {item.label}
                    </NavLink>
                  ) : (
                    <button
                      className={`flex items-center gap-1 px-4 py-3.5 text-sm font-semibold uppercase tracking-wide transition-colors ${
                        isActive ? 'text-accent-400' : 'text-white/85 hover:text-accent-300'
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${openDropdown === item.label ? 'rotate-180' : ''}`}
                      />
                    </button>
                  )}

                  <AnimatePresence>
                    {item.dropdown && openDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="absolute left-0 top-full z-50 w-72 rounded-xl border border-ink-100 bg-white py-2 shadow-2xl shadow-ink-900/10"
                      >
                        {item.dropdown.map((sub) => (
                          <DropdownItem key={sub.path ?? sub.label} item={sub} />
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2 py-2 lg:py-0">
            <div className="relative hidden sm:block">
              <AnimatePresence mode="wait">
                {searchOpen ? (
                  <motion.div
                    key="input"
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 220, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <input
                      autoFocus
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search pages..."
                      className="w-[220px] rounded-full bg-white/10 px-4 py-2 text-sm text-white placeholder:text-white/50 outline-none ring-1 ring-white/20 focus:ring-accent-400"
                    />
                    {results.length > 0 && (
                      <div className="absolute left-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-xl border border-ink-100 bg-white py-1 shadow-2xl">
                        {results.map((r) => (
                          <button
                            key={r.path}
                            onClick={() => navigate(r.path)}
                            className="flex w-full flex-col px-4 py-2 text-left text-sm hover:bg-brand-50"
                          >
                            <span className="text-ink-700">{r.label}</span>
                            {r.group && <span className="text-xs text-ink-400">{r.group}</span>}
                          </button>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
            <button
              onClick={() => setSearchOpen((v) => !v)}
              className="hidden rounded-full p-2.5 text-white/85 transition-colors hover:bg-white/10 hover:text-white sm:block"
              aria-label="Toggle search"
            >
              {searchOpen ? <X size={18} /> : <Search size={18} />}
            </button>
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-full p-2.5 text-white/85 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </nav>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  )
}
