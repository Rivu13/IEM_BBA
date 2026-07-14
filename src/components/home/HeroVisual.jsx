import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import home1 from '../../assets/images/home1.jpg'
import home2 from '../../assets/images/home2.jpg'
import home3 from '../../assets/images/home3.jpg'
import home4 from '../../assets/images/home4.jpg'

const images = { home1, home2, home3, home4 }

export default function HeroVisual({ slides }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4500)
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <div className="relative mx-auto max-w-md">
      <div className="absolute -inset-4 -z-10 rotate-6 rounded-[2.5rem] bg-linear-to-br from-accent-300/50 to-brand-300/50" />

      <div className="relative aspect-4/5 w-full overflow-hidden rounded-[2.5rem] border-4 border-white shadow-2xl shadow-brand-900/20">
        <AnimatePresence mode="wait">
          <motion.img
            key={slides[index].id}
            src={images[slides[index].key]}
            alt={slides[index].caption}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
      </div>

      <div className="mt-5 flex justify-center gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === index ? 'w-7 bg-brand-700' : 'w-2.5 bg-ink-200 hover:bg-ink-300'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
