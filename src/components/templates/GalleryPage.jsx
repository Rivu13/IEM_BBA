import PageHeader from '../common/PageHeader'
import AnimatedSection from '../common/AnimatedSection'
import ImagePlaceholder from '../common/ImagePlaceholder'

const tones = ['brand', 'accent', 'ink']

export default function GalleryPage({ data, trail }) {
  return (
    <div>
      <PageHeader title={data.title} trail={trail} />
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        {data.intro && (
          <AnimatedSection>
            <p className="max-w-3xl text-lg leading-relaxed text-ink-600">{data.intro}</p>
          </AnimatedSection>
        )}

        {data.groups?.map((group, gi) => (
          <AnimatedSection key={group.year} id={group.anchor} delay={gi * 0.05} className="scroll-mt-28 mt-12 first:mt-10 rounded-xl">
            <h3 className="mb-5 font-display text-xl font-semibold text-ink-800">{group.year}</h3>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.images.map((img, i) => (
                <ImagePlaceholder key={img.caption} caption={img.caption} tone={tones[i % tones.length]} />
              ))}
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  )
}
