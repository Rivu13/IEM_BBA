import PageHeader from '../common/PageHeader'
import AnimatedSection from '../common/AnimatedSection'
import ImageLightbox from '../common/ImageLightbox'
import accreditationImg from '../../assets/images/Accreditation.jpg'

export default function AccreditationPage({ data, trail }) {
  return (
    <div>
      <PageHeader title={data.title} trail={trail} />
      <div className="mx-auto max-w-3xl px-6 py-14 text-center lg:py-20">
        <AnimatedSection>
          <h2 className="font-display text-xl font-semibold leading-relaxed text-ink-800 sm:text-2xl">{data.heading}</h2>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="mx-auto mt-10 max-w-lg">
          <ImageLightbox src={accreditationImg} alt="NAAC Certificate of Accreditation" />
          <p className="mt-3 text-sm text-ink-400">Click the certificate to zoom in</p>
        </AnimatedSection>
      </div>
    </div>
  )
}
