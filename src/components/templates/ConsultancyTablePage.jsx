import { useState } from 'react'
import { FileText } from 'lucide-react'
import PageHeader from '../common/PageHeader'
import AnimatedSection from '../common/AnimatedSection'
import PDFModal from '../common/PDFModal'

export default function ConsultancyTablePage({ data, trail }) {
  const [active, setActive] = useState(null)

  return (
    <div>
      <PageHeader title={data.title} trail={trail} />
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <AnimatedSection>
          <h2 className="mb-8 font-display text-xl font-semibold text-ink-800">{data.intro}</h2>
        </AnimatedSection>
        <AnimatedSection delay={0.1} className="overflow-x-auto rounded-2xl border border-ink-100 shadow-sm">
          <table className="w-full min-w-180 border-collapse text-left text-sm">
            <thead>
              <tr className="bg-brand-700 text-white">
                {data.columns.map((col) => (
                  <th key={col} className="px-5 py-3.5 font-display font-semibold">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.rows.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-ink-50/60'}>
                  <td className="px-5 py-3.5 align-top text-ink-600">{row.consultant}</td>
                  <td className="px-5 py-3.5 align-top text-ink-600">{row.project}</td>
                  <td className="px-5 py-3.5 align-top text-ink-600">{row.agency}</td>
                  <td className="px-5 py-3.5 align-top">
                    <button
                      onClick={() => setActive({ label: row.project, meta: row.consultant, file: row.file })}
                      aria-label={`View letter of consultancy for ${row.project}`}
                      className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700 transition-colors hover:bg-brand-700 hover:text-white"
                    >
                      <FileText size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </AnimatedSection>
      </div>
      <PDFModal doc={active} onClose={() => setActive(null)} />
    </div>
  )
}
