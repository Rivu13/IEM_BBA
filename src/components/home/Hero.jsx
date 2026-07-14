import { motion } from 'framer-motion'
import { ArrowRight, Award, CheckCircle2, Sparkles } from 'lucide-react'
import Button from '../common/Button'
import HeroVisual from './HeroVisual'

export default function Hero({ hero }) {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Decorative background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="absolute top-20 -right-32 h-112 w-md rounded-full bg-accent-200/40 blur-3xl" />
        <div className="absolute inset-0 opacity-35 bg-[radial-gradient(circle_at_1px_1px,var(--color-ink-200)_1px,transparent_0)] bg-size-[28px_28px] mask-[radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 py-16 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col gap-6"
        >
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-700">
            <Sparkles size={14} />
            {hero.eyebrow}
          </span>

          <h1 className="font-display text-4xl font-bold leading-[1.1] text-ink-800 sm:text-5xl lg:text-[3.4rem]">
            {hero.headline.split(hero.highlightWord).map((part, i, arr) => (
              <span key={i}>
                {part}
                {i < arr.length - 1 && (
                  <span className="bg-linear-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">
                    {hero.highlightWord}
                  </span>
                )}
              </span>
            ))}
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-ink-500">{hero.description}</p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Button to={hero.primaryCta.path} variant="accent">
              {hero.primaryCta.label}
              <ArrowRight size={16} />
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4">
            {hero.trustBadges.map((badge) => (
              <span key={badge} className="flex items-center gap-1.5 text-sm font-medium text-ink-500">
                <CheckCircle2 size={16} className="text-brand-600" />
                {badge}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          className="relative"
        >
          <HeroVisual slides={hero.slides} />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="absolute -bottom-6 -left-6 flex items-center gap-3 rounded-2xl border border-ink-100 bg-white px-5 py-4 shadow-xl shadow-brand-900/10"
          >
            <span className="font-display text-3xl font-bold text-brand-700">
              {hero.floatingStat.value}
              {hero.floatingStat.suffix}
            </span>
            <span className="max-w-24 text-xs font-medium leading-tight text-ink-500">{hero.floatingStat.label}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -12, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: -4 }}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="absolute -top-6 -right-4 flex items-center gap-2 rounded-2xl bg-ink-900 px-4 py-3 text-white shadow-xl shadow-ink-900/20 sm:-right-8"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-500">
              <Award size={18} />
            </span>
            <span className="max-w-32 text-xs font-semibold leading-tight">{hero.floatingBadge.label}</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
