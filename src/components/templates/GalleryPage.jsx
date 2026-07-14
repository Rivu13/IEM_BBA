import { useState } from 'react'
import PageHeader from '../common/PageHeader'
import AnimatedSection from '../common/AnimatedSection'
import ImagePlaceholder from '../common/ImagePlaceholder'
import PDFCard from '../common/PDFCard'
import PDFModal from '../common/PDFModal'

const tones = ['brand', 'accent', 'ink']

export default function GalleryPage({ data, trail }) {
  const [active, setActive] = useState(null)

  return (
    <div>
      <PageHeader title={data.title} trail={trail} />
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <AnimatedSection>
          <p className="max-w-3xl text-lg leading-relaxed text-ink-600">{data.intro}</p>
        </AnimatedSection>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.images.map((img, i) => (
            <AnimatedSection key={img.caption} delay={i * 0.05}>
              <ImagePlaceholder caption={img.caption} tone={tones[i % tones.length]} />
            </AnimatedSection>
          ))}
        </div>

        {data.pdf && (
          <AnimatedSection delay={0.2} className="mt-10 max-w-sm">
            <PDFCard doc={data.pdf} onOpen={setActive} />
          </AnimatedSection>
        )}
      </div>
      <PDFModal doc={active} onClose={() => setActive(null)} />
    </div>
  )
}
