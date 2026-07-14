import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

export default function DropdownItem({ item, depth = 0 }) {
  const [open, setOpen] = useState(false)
  const closeTimer = useRef(null)

  function handleEnter() {
    clearTimeout(closeTimer.current)
    setOpen(true)
  }
  function handleLeave() {
    closeTimer.current = setTimeout(() => setOpen(false), 150)
  }

  const rowClasses =
    'flex items-center justify-between gap-3 px-5 py-2.5 text-sm text-ink-600 transition-colors hover:bg-brand-50 hover:text-brand-700'

  return (
    <div className="relative" onMouseEnter={() => item.children && handleEnter()} onMouseLeave={() => item.children && handleLeave()}>
      {item.path ? (
        <Link to={item.path} className={rowClasses}>
          {item.label}
          {item.children && <ChevronRight size={14} className="shrink-0 text-ink-300" />}
        </Link>
      ) : (
        <span className={`${rowClasses} cursor-default font-medium text-ink-700`}>
          {item.label}
          {item.children && <ChevronRight size={14} className="shrink-0 text-ink-300" />}
        </span>
      )}

      <AnimatePresence>
        {item.children && open && (
          <motion.div
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="absolute left-full top-0 z-50 w-64 rounded-xl border border-ink-100 bg-white py-2 shadow-2xl shadow-ink-900/10"
          >
            {item.children.map((child) => (
              <DropdownItem key={child.path ?? child.label} item={child} depth={depth + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
