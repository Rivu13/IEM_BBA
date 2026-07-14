import PageHeader from '../common/PageHeader'
import AnimatedSection from '../common/AnimatedSection'
import SectionHeading from '../common/SectionHeading'
import Card from '../common/Card'
import lead1 from '../../assets/images/lead1.jpg'
import lead2 from '../../assets/images/lead2.jpg'
import lead3 from '../../assets/images/lead3.png'
import award from '../../assets/images/award.jpg'

const images = { lead1, lead2, lead3, award }

export default function AboutGroupPage({ data, trail }) {
  return (
    <div>
      <PageHeader title={data.title} trail={trail} />
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <AnimatedSection>
          <SectionHeading eyebrow="Leadership" title={data.leadersHeading} align="center" />
        </AnimatedSection>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.leaders.map((leader, i) => (
            <AnimatedSection key={leader.key} delay={i * 0.08}>
              <Card className="flex flex-col items-center gap-4 text-center" hover={false}>
                <img
                  src={images[leader.key]}
                  alt={leader.name}
                  className="h-40 w-40 rounded-full border-4 border-brand-50 object-cover shadow-md"
                />
                <div>
                  <p className="font-display font-semibold text-ink-800">{leader.name}</p>
                  <p className="mt-1 text-sm font-medium text-brand-700">{leader.designation}</p>
                  {leader.credentials && (
                    <p className="mt-2 text-xs leading-relaxed text-ink-400">{leader.credentials}</p>
                  )}
                </div>
              </Card>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.15} className="mx-auto mt-16 max-w-3xl">
          <h2 className="mb-4 font-display text-2xl font-semibold text-ink-800">{data.aboutHeading}</h2>
          <div className="flex flex-col gap-4 text-ink-500 leading-relaxed">
            {data.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2} className="mt-12">
          <img src={images[data.awardImage]} alt="Awards & Achievements" className="w-full rounded-2xl border border-ink-100 shadow-sm" />
        </AnimatedSection>
      </div>
    </div>
  )
}
