import { useState } from 'react'
import PageHeader from '../common/PageHeader'
import AnimatedSection from '../common/AnimatedSection'
import PDFCard from '../common/PDFCard'
import PDFModal from '../common/PDFModal'

export default function DocumentListPage({ data, trail }) {
  const [active, setActive] = useState(null)

  return (
    <div>
      <PageHeader title={data.title} trail={trail} />
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <AnimatedSection>
          <p className="max-w-3xl text-lg leading-relaxed text-ink-600">{data.intro}</p>
        </AnimatedSection>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.documents.map((doc, i) => (
            <AnimatedSection key={doc.file} id={doc.anchor} delay={i * 0.05} className="scroll-mt-28 rounded-2xl">
              <PDFCard doc={doc} onOpen={setActive} />
            </AnimatedSection>
          ))}
        </div>

        {data.table && (
          <AnimatedSection delay={0.15} className="mt-14">
            <h2 className="mb-5 font-display text-xl font-semibold text-ink-800">{data.table.heading}</h2>
            <div className="overflow-x-auto rounded-2xl border border-ink-100 shadow-sm">
              <table className="w-full min-w-180 border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-brand-700 text-white">
                    {data.table.columns.map((col) => (
                      <th key={col} className="px-5 py-3.5 font-display font-semibold">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.table.rows.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-ink-50/60'}>
                      {row.map((cell, j) => (
                        <td key={j} className="px-5 py-3.5 align-top text-ink-600">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedSection>
        )}
      </div>
      <PDFModal doc={active} onClose={() => setActive(null)} />
    </div>
  )
}
