import { UserRound } from 'lucide-react'
import PageHeader from '../common/PageHeader'
import AnimatedSection from '../common/AnimatedSection'
import Card from '../common/Card'

export default function PeopleListPage({ data, trail }) {
  return (
    <div>
      <PageHeader title={data.title} trail={trail} />
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <AnimatedSection>
          <p className="max-w-3xl text-lg leading-relaxed text-ink-600">{data.intro}</p>
        </AnimatedSection>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.members.map((member, i) => (
            <AnimatedSection key={member.name} delay={i * 0.06}>
              <Card className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                  <UserRound size={26} />
                </span>
                <div>
                  <p className="font-semibold text-ink-800">{member.name}</p>
                  <p className="text-sm text-ink-500">{member.role}</p>
                </div>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  )
}
