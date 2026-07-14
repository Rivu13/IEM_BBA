import PageHeader from '../common/PageHeader'
import AnimatedSection from '../common/AnimatedSection'
import Card from '../common/Card'

export default function CommitteeGroupsPage({ data, trail }) {
  return (
    <div>
      <PageHeader title={data.title} trail={trail} />
      <div className="mx-auto max-w-5xl px-6 py-14 lg:py-20">
        <AnimatedSection>
          <p className="mb-10 max-w-3xl text-lg leading-relaxed text-ink-600">{data.intro}</p>
        </AnimatedSection>
        <div className="grid gap-6 sm:grid-cols-2">
          {data.groups.map((group, i) => (
            <AnimatedSection key={group.heading} delay={i * 0.05}>
              <Card hover={false} className="h-full">
                <h3 className="mb-4 font-display text-base font-semibold text-ink-800">{group.heading}</h3>
                <ol className="flex flex-col gap-2">
                  {group.members.map((member, idx) => (
                    <li key={idx} className="flex gap-2 text-sm leading-relaxed text-ink-600">
                      <span className="shrink-0 font-medium text-brand-600">{idx + 1}.</span>
                      <span>
                        {member.name}
                        <span className="text-ink-400">, {member.role}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  )
}
