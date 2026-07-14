import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import contact from '../../data/contact.json'
import PageHeader from '../common/PageHeader'
import AnimatedSection from '../common/AnimatedSection'
import Card from '../common/Card'
import ImagePlaceholder from '../common/ImagePlaceholder'

export default function ContactPage() {
  return (
    <div>
      <PageHeader title={contact.title} trail={[{ label: 'Contact Us' }]} />
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 lg:grid-cols-2 lg:py-20">
        <AnimatedSection className="flex flex-col gap-6">
          <p className="text-lg leading-relaxed text-ink-600">{contact.intro}</p>

          <Card className="flex items-start gap-3" hover={false}>
            <MapPin size={20} className="mt-0.5 shrink-0 text-brand-700" />
            <div>
              <p className="font-semibold text-ink-800">Address</p>
              <p className="text-sm text-ink-500">
                {contact.address.line1}, {contact.address.line2}, {contact.address.line3}
              </p>
            </div>
          </Card>

          <Card className="flex items-start gap-3" hover={false}>
            <Phone size={20} className="mt-0.5 shrink-0 text-brand-700" />
            <div className="flex flex-col gap-1">
              <p className="font-semibold text-ink-800">Phone</p>
              {contact.phones.map((p) => (
                <a key={p.value} href={`tel:${p.value}`} className="text-sm text-ink-500 hover:text-brand-700">
                  {p.label}: {p.value}
                </a>
              ))}
            </div>
          </Card>

          <Card className="flex items-start gap-3" hover={false}>
            <Mail size={20} className="mt-0.5 shrink-0 text-brand-700" />
            <div className="flex flex-col gap-1">
              <p className="font-semibold text-ink-800">Email</p>
              {contact.emails.map((e) => (
                <a key={e.value} href={`mailto:${e.value}`} className="text-sm text-ink-500 hover:text-brand-700">
                  {e.label}: {e.value}
                </a>
              ))}
            </div>
          </Card>

          <Card className="flex items-start gap-3" hover={false}>
            <Clock size={20} className="mt-0.5 shrink-0 text-brand-700" />
            <div>
              <p className="font-semibold text-ink-800">Office Hours</p>
              <p className="text-sm text-ink-500">{contact.officeHours}</p>
            </div>
          </Card>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <ImagePlaceholder caption="Campus Location Map" icon="building" tone="ink" className="h-full min-h-80" />
        </AnimatedSection>
      </div>
    </div>
  )
}
