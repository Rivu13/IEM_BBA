import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import PageHeader from '../common/PageHeader'
import AnimatedSection from '../common/AnimatedSection'

export default function AccordionPage({ data, trail }) {
  const [open, setOpen] = useState(0)

  return (
    <div>
      <PageHeader title={data.title} trail={trail} />
      <div className="mx-auto max-w-4xl px-6 py-14 lg:py-20">
        <AnimatedSection>
          <p className="text-lg leading-relaxed text-ink-600">{data.intro}</p>
        </AnimatedSection>
        <div className="mt-10 flex flex-col gap-3">
          {data.categories.map((cat, i) => (
            <AnimatedSection key={cat.heading} delay={i * 0.05}>
              <div className="overflow-hidden rounded-2xl border border-ink-100 bg-white">
                <button
                  onClick={() => setOpen((cur) => (cur === i ? -1 : i))}
                  className="flex w-full items-center justify-between px-6 py-4 text-left"
                >
                  <span className="font-semibold text-ink-800">{cat.heading}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-brand-600 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 leading-relaxed text-ink-500">{cat.body}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  )
}
