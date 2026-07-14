import AnimatedSection from './AnimatedSection'
import Breadcrumb from './Breadcrumb'

export default function PageHeader({ title, trail }) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900 px-6 py-14 sm:py-16">
      <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:20px_20px]" />
      <AnimatedSection className="relative mx-auto flex max-w-7xl flex-col gap-3">
        <Breadcrumb trail={trail} />
        <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">{title}</h1>
      </AnimatedSection>
    </div>
  )
}
