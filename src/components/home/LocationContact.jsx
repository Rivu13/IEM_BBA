import { Mail, MapPin, Phone, Printer } from 'lucide-react'
import AnimatedSection from '../common/AnimatedSection'
import SectionHeading from '../common/SectionHeading'
import Card from '../common/Card'

export default function LocationContact({ data }) {
  return (
    <section className="bg-ink-50/60 py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
        <AnimatedSection className="flex flex-col gap-5">
          <SectionHeading eyebrow="Find Us" title="Our Location" />
          <div className="overflow-hidden rounded-2xl border border-ink-100 shadow-sm">
            <iframe
              title="IEM BBA Department Location"
              src={data.mapEmbedUrl}
              className="h-96 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="flex flex-col gap-5">
          <SectionHeading eyebrow="Get in Touch" title="Contact Us" />
          <div className="flex flex-col gap-5">
            {data.contactBlocks.map((block) => (
              <Card key={block.heading} hover={false}>
                <h3 className="mb-3 font-display text-base font-semibold text-ink-800">{block.heading}</h3>
                <div className="flex flex-col gap-2.5 text-sm text-ink-500">
                  <p className="flex items-start gap-2.5">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-brand-700" />
                    {block.address}
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Phone size={16} className="mt-0.5 shrink-0 text-brand-700" />
                    <span>
                      <span className="font-medium text-ink-700">Phone No.: </span>
                      {block.phones.join(', ')}
                    </span>
                  </p>
                  {block.fax && (
                    <p className="flex items-start gap-2.5">
                      <Printer size={16} className="mt-0.5 shrink-0 text-brand-700" />
                      <span>
                        <span className="font-medium text-ink-700">Fax No.: </span>
                        {block.fax}
                      </span>
                    </p>
                  )}
                  <p className="flex items-start gap-2.5">
                    <Mail size={16} className="mt-0.5 shrink-0 text-brand-700" />
                    <a href={`mailto:${block.email}`} className="hover:text-brand-700">
                      {block.email}
                    </a>
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
