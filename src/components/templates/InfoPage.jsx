import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import PageHeader from '../common/PageHeader'
import AnimatedSection from '../common/AnimatedSection'
import Card from '../common/Card'
import PDFCard from '../common/PDFCard'
import PDFModal from '../common/PDFModal'

export default function InfoPage({ data, trail }) {
  const [active, setActive] = useState(null)
  const hasSidebar = Boolean(data.highlights || data.pdf)

  return (
    <div>
      <PageHeader title={data.title} trail={trail} />
      <div className={`mx-auto grid max-w-6xl gap-10 px-6 py-14 lg:py-20 ${hasSidebar ? 'lg:grid-cols-3' : ''}`}>
        <div className={`flex flex-col gap-8 ${hasSidebar ? 'lg:col-span-2' : ''}`}>
          {data.intro && (
            <AnimatedSection>
              <p className="text-lg leading-relaxed text-ink-600">{data.intro}</p>
            </AnimatedSection>
          )}
          {data.sections?.map((section, i) => (
            <AnimatedSection key={section.heading} id={section.anchor} delay={i * 0.08} className="scroll-mt-28 rounded-xl">
              <h3 className="mb-2 font-display text-xl font-semibold text-ink-800">{section.heading}</h3>
              {section.body && <p className="leading-relaxed text-ink-500">{section.body}</p>}
              {section.items && (
                <ul className="flex flex-col gap-2.5">
                  {section.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-relaxed text-ink-500">
                      <CheckCircle2 size={17} className="mt-1 shrink-0 text-brand-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </AnimatedSection>
          ))}
        </div>

        {hasSidebar && (
          <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            {data.highlights && (
              <AnimatedSection delay={0.15}>
                <Card>
                  <h4 className="mb-4 font-display text-base font-semibold text-ink-800">At a Glance</h4>
                  <ul className="flex flex-col gap-3">
                    {data.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-ink-600">
                        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand-600" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </Card>
              </AnimatedSection>
            )}

            {data.pdf && (
              <AnimatedSection delay={0.2}>
                <PDFCard doc={data.pdf} onOpen={setActive} />
              </AnimatedSection>
            )}
          </div>
        )}
      </div>
      <PDFModal doc={active} onClose={() => setActive(null)} />
    </div>
  )
}
