import PageHeader from '../common/PageHeader'
import AnimatedSection from '../common/AnimatedSection'
import hodPhoto from '../../assets/images/BBAhod.jpg'

export default function HodMessagePage({ data, trail }) {
  return (
    <div>
      <PageHeader title={data.title} trail={trail} />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:py-20">
        <AnimatedSection className="flex flex-col items-center gap-4 text-center lg:sticky lg:top-28">
          <img
            src={hodPhoto}
            alt={data.photoCaption[0]}
            className="h-56 w-56 rounded-2xl border-4 border-brand-50 object-cover shadow-md"
          />
          <div className="text-sm leading-relaxed text-ink-500">
            {data.photoCaption.map((line, i) => (
              <p key={i} className={i === 0 ? 'font-display font-semibold text-ink-800' : ''}>
                {line}
              </p>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="flex flex-col gap-5">
          <h2 className="font-display text-2xl font-semibold text-ink-800">{data.heading}</h2>
          <p className="leading-relaxed text-ink-500">{data.paragraph}</p>
        </AnimatedSection>
      </div>
    </div>
  )
}
