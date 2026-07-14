import { CheckCircle2 } from 'lucide-react'
import AnimatedSection from '../common/AnimatedSection'
import Button from '../common/Button'
import welcomeBanner from '../../assets/images/welcome.jpg'

export default function WelcomeSection({ welcome }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <AnimatedSection className="flex flex-col gap-5">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent-600">Welcome</span>
          <h2 className="font-display text-3xl font-bold text-ink-800 sm:text-4xl">{welcome.heading}</h2>
          <div className="flex flex-col gap-4 text-ink-500 leading-relaxed">
            {welcome.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div>
            <Button to={welcome.cta.path} variant="outline">
              {welcome.cta.label}
            </Button>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="rounded-3xl bg-ink-50/70 p-8">
          <h3 className="mb-5 font-display text-lg font-semibold text-ink-800">Why Students Choose Us</h3>
          <ul className="flex flex-col gap-4">
            {welcome.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-600">
                <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-brand-600" />
                {item}
              </li>
            ))}
          </ul>
        </AnimatedSection>
      </div>

      <AnimatedSection delay={0.15} className="mt-12">
        <img
          src={welcomeBanner}
          alt={welcome.banner?.alt ?? 'IEM BBA Department Accreditations & Achievements'}
          className="w-full rounded-2xl border border-ink-100 shadow-sm"
        />
      </AnimatedSection>
    </section>
  )
}
