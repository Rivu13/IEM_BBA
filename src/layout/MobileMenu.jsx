import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, X } from 'lucide-react'
import nav from '../data/nav.json'

function MobileDropdownItem({ item, depth = 0 }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-ink-50 last:border-0" style={{ paddingLeft: depth * 14 }}>
      <div className="flex items-center">
        {item.path ? (
          <Link to={item.path} className="flex-1 py-2.5 pl-8 pr-2 text-sm text-ink-500 hover:text-brand-700">
            {item.label}
          </Link>
        ) : (
          <span className="flex-1 py-2.5 pl-8 pr-2 text-sm font-medium text-ink-700">{item.label}</span>
        )}
        {item.children && (
          <button
            onClick={() => setOpen((v) => !v)}
            className="p-2.5 pr-4 text-ink-400"
            aria-label={`Toggle ${item.label} submenu`}
          >
            <ChevronDown size={14} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>
      <AnimatePresence>
        {item.children && open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden bg-ink-50/60"
          >
            {item.children.map((child) => (
              <MobileDropdownItem key={child.path ?? child.label} item={child} depth={depth + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function MobileMenu({ open, onClose }) {
  const [expanded, setExpanded] = useState(null)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-ink-900/60 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-50 flex w-[86%] max-w-sm flex-col bg-white shadow-2xl lg:hidden"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.28, ease: 'easeOut' }}
          >
            <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
              <span className="font-display font-semibold text-ink-800">Menu</span>
              <button onClick={onClose} className="rounded-full p-2 text-ink-500 hover:bg-ink-100" aria-label="Close menu">
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-2 py-3">
              {nav.items.map((item) => (
                <div key={item.label} className="border-b border-ink-50 last:border-0">
                  {item.path ? (
                    <Link
                      to={item.path}
                      className="block px-4 py-3.5 text-sm font-semibold uppercase tracking-wide text-ink-700"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <>
                      <button
                        onClick={() => setExpanded((cur) => (cur === item.label ? null : item.label))}
                        className="flex w-full items-center justify-between px-4 py-3.5 text-sm font-semibold uppercase tracking-wide text-ink-700"
                      >
                        {item.label}
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-200 ${expanded === item.label ? 'rotate-180' : ''}`}
                        />
                      </button>
                      <AnimatePresence>
                        {expanded === item.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden bg-ink-50/60"
                          >
                            {item.dropdown.map((sub) => (
                              <MobileDropdownItem key={sub.path ?? sub.label} item={sub} />
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  )}
                </div>
              ))}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
