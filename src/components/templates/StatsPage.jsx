import PageHeader from '../common/PageHeader'
import AnimatedSection from '../common/AnimatedSection'
import Card from '../common/Card'

export default function StatsPage({ data, trail }) {
  return (
    <div>
      <PageHeader title={data.title} trail={trail} />
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <AnimatedSection>
          <p className="max-w-3xl text-lg leading-relaxed text-ink-600">{data.intro}</p>
        </AnimatedSection>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data.stats.map((s, i) => (
            <AnimatedSection key={s.label} delay={i * 0.06}>
              <Card className="text-center" hover={false}>
                <p className="font-display text-3xl font-bold text-brand-700">
                  {s.value}
                  {s.suffix}
                </p>
                <p className="mt-1 text-sm text-ink-500">{s.label}</p>
              </Card>
            </AnimatedSection>
          ))}
        </div>

        {data.sections && (
          <div className="mt-12 flex flex-col gap-8">
            {data.sections.map((section, i) => (
              <AnimatedSection key={section.heading} delay={i * 0.08}>
                <h3 className="mb-2 font-display text-xl font-semibold text-ink-800">{section.heading}</h3>
                <p className="leading-relaxed text-ink-500">{section.body}</p>
              </AnimatedSection>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
