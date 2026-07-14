import PageHeader from '../common/PageHeader'
import AnimatedSection from '../common/AnimatedSection'

export default function MembersTablePage({ data, trail }) {
  return (
    <div>
      <PageHeader title={data.title} trail={trail} />
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <AnimatedSection>
          <p className="mb-8 max-w-3xl text-lg leading-relaxed text-ink-600">{data.intro}</p>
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
                <tr key={row[0]} className={i % 2 === 0 ? 'bg-white' : 'bg-ink-50/60'}>
                  {row.map((cell, j) => (
                    <td key={j} className="px-5 py-3.5 align-top text-ink-600">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </AnimatedSection>
      </div>
    </div>
  )
}
