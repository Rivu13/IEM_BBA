import { Trophy } from 'lucide-react'
import PageHeader from '../common/PageHeader'
import AnimatedSection from '../common/AnimatedSection'
import award from '../../assets/images/award.jpg'
import award1 from '../../assets/images/award (1).jpg'
import award2 from '../../assets/images/award2.jpeg'

const images = { award, award1, award2 }

export default function AchievementsPage({ data, trail }) {
  return (
    <div>
      <PageHeader title={data.title} trail={trail} />
      <div className="mx-auto max-w-4xl px-6 py-14 lg:py-20">
        <AnimatedSection>
          <ul className="flex flex-col gap-4">
            {data.bullets.map((item) => (
              <li key={item} className="flex items-start gap-3 leading-relaxed text-ink-600">
                <Trophy size={18} className="mt-1 shrink-0 text-accent-500" />
                {item}
              </li>
            ))}
          </ul>
        </AnimatedSection>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {data.images.map((key, i) => (
            <AnimatedSection key={key} delay={i * 0.1}>
              <img src={images[key]} alt="Awards & Achievements" className="w-full rounded-2xl border border-ink-100 shadow-sm" />
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.15} className="mt-14">
          <h2 className="mb-5 font-display text-xl font-semibold text-ink-800">{data.ghrdcHeading}</h2>
          <ul className="flex flex-col gap-4">
            {data.ghrdcBullets.map((item) => (
              <li key={item} className="flex items-start gap-3 leading-relaxed text-ink-600">
                <Trophy size={18} className="mt-1 shrink-0 text-brand-600" />
                {item}
              </li>
            ))}
          </ul>
        </AnimatedSection>

        <AnimatedSection delay={0.2} className="mt-10">
          <img src={images[data.finalImage]} alt="GHRDC Certificate of Achievement" className="mx-auto w-full max-w-2xl rounded-2xl border border-ink-100 shadow-sm" />
        </AnimatedSection>
      </div>
    </div>
  )
}
