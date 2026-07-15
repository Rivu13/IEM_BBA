import { Mail, MapPin, Phone, Printer } from 'lucide-react'
import contact from '../../data/contact.json'
import PageHeader from '../common/PageHeader'
import AnimatedSection from '../common/AnimatedSection'
import Card from '../common/Card'

export default function ContactPage() {
  return (
    <div>
      <PageHeader title={contact.title} trail={[{ label: 'Contact Us' }]} />
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 lg:grid-cols-2 lg:py-20">
        <div className="flex flex-col gap-6">
          {contact.offices.map((office, i) => (
            <AnimatedSection key={office.name} delay={i * 0.08}>
              <Card className="flex flex-col gap-3" hover={false}>
                <h3 className="font-display text-lg font-semibold text-ink-800">{office.name}</h3>

                <div className="flex items-start gap-3">
                  <MapPin size={20} className="mt-0.5 shrink-0 text-brand-700" />
                  <div className="text-sm leading-relaxed text-ink-500">
                    {office.address.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone size={20} className="mt-0.5 shrink-0 text-brand-700" />
                  <div className="flex flex-col gap-1">
                    {office.phones.map((p) => (
                      <p key={p.value} className="text-sm text-ink-500">
                        <span className="font-semibold text-ink-800">{p.label}: </span>
                        {p.value}
                      </p>
                    ))}
                  </div>
                </div>

                {office.fax && (
                  <div className="flex items-start gap-3">
                    <Printer size={20} className="mt-0.5 shrink-0 text-brand-700" />
                    <p className="text-sm text-ink-500">
                      <span className="font-semibold text-ink-800">Fax No.: </span>
                      {office.fax}
                    </p>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <Mail size={20} className="mt-0.5 shrink-0 text-brand-700" />
                  <div className="flex flex-col gap-1">
                    {office.emails.map((e) => (
                      <a key={e.value} href={`mailto:${e.value}`} className="text-sm text-ink-500 hover:text-brand-700">
                        <span className="font-semibold text-ink-800">{e.label}: </span>
                        {e.value}
                      </a>
                    ))}
                  </div>
                </div>
              </Card>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.15} className="lg:sticky lg:top-28 lg:self-start">
          <div className="h-full min-h-96 overflow-hidden rounded-xl border border-ink-100 shadow-sm">
            <iframe
              title="Campus Location Map"
              src={contact.mapEmbedUrl}
              className="h-full min-h-96 w-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </AnimatedSection>
      </div>
    </div>
  )
}
