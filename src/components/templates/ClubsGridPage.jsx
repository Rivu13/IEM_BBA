import { Building2 } from 'lucide-react'
import PageHeader from '../common/PageHeader'
import AnimatedSection from '../common/AnimatedSection'
import Card from '../common/Card'

export default function ClubsGridPage({ data, trail }) {
  return (
    <div>
      <PageHeader title={data.title} trail={trail} />
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <AnimatedSection>
          <p className="max-w-3xl text-lg leading-relaxed text-ink-600">{data.intro}</p>
        </AnimatedSection>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, i) => (
            <AnimatedSection key={item.name} delay={i * 0.05}>
              <Card className="flex flex-col items-center gap-3 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-50 text-accent-600">
                  <Building2 size={26} />
                </span>
                <p className="font-semibold text-ink-800">{item.name}</p>
                <p className="text-sm text-ink-500">{item.tagline}</p>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  )
}
