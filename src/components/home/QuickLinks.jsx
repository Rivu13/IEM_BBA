import { Link } from 'react-router-dom'
import AnimatedSection from '../common/AnimatedSection'
import nirf from '../../assets/images/nirf.jpg'
import naac from '../../assets/images/naac.jpg'
import swayam from '../../assets/images/swayam.jpg'
import ugc from '../../assets/images/ugc.jpg'
import mhrd from '../../assets/images/mhrd.jpg'
import finance from '../../assets/images/finance.jpg'
import aikyam from '../../assets/images/aikyam.jpg'
import analytica from '../../assets/images/analytica.jpg'
import wbhed from '../../assets/images/wbhed.jpg'

const images = { nirf, naac, swayam, ugc, mhrd, finance, aikyam, analytica, wbhed }

function isExternal(url) {
  return /^https?:\/\//.test(url)
}

export default function QuickLinks({ links }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
      <AnimatedSection className="flex items-center gap-6">
        <span className="h-px flex-1 bg-ink-200" />
        <h2 className="font-display shrink-0 text-2xl font-semibold text-accent-600">Quick Links</h2>
        <span className="h-px flex-1 bg-ink-200" />
      </AnimatedSection>

      <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
        {links.map((link, i) => {
          const content = (
            <div className="flex h-28 items-center justify-center rounded-xl border border-ink-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <img src={images[link.key]} alt={link.name} className="max-h-full max-w-full object-contain" />
            </div>
          )
          return (
            <AnimatedSection key={link.key} delay={i * 0.04}>
              {isExternal(link.url) ? (
                <a href={link.url} target="_blank" rel="noreferrer" aria-label={link.name}>
                  {content}
                </a>
              ) : (
                <Link to={link.url} aria-label={link.name}>
                  {content}
                </Link>
              )}
            </AnimatedSection>
          )
        })}
      </div>
    </section>
  )
}
