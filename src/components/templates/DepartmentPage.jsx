import { Compass, Target } from 'lucide-react'
import PageHeader from '../common/PageHeader'
import AnimatedSection from '../common/AnimatedSection'
import Card from '../common/Card'

export default function DepartmentPage({ data, trail }) {
  return (
    <div>
      <PageHeader title={data.title} trail={trail} />
      <div className="mx-auto max-w-4xl px-6 py-14 lg:py-20">
        <AnimatedSection className="flex flex-col gap-5">
          <h2 className="font-display text-2xl font-semibold text-ink-800">{data.heading}</h2>
          <div className="flex flex-col gap-4 text-ink-500 leading-relaxed">
            {data.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </AnimatedSection>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <AnimatedSection delay={0.1}>
            <Card className="h-full" hover={false}>
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <Target size={22} />
              </span>
              <h3 className="mb-3 font-display text-lg font-semibold text-ink-800">Mission</h3>
              <p className="text-sm leading-relaxed text-ink-500">{data.mission}</p>
            </Card>
          </AnimatedSection>

          <AnimatedSection delay={0.18}>
            <Card className="h-full" hover={false}>
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                <Compass size={22} />
              </span>
              <h3 className="mb-3 font-display text-lg font-semibold text-ink-800">Vision</h3>
              <p className="text-sm leading-relaxed text-ink-500">{data.vision}</p>
            </Card>
          </AnimatedSection>
        </div>
      </div>
    </div>
  )
}
