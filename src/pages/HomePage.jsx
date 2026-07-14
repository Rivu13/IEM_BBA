import home from '../data/home.json'
import Hero from '../components/home/Hero'
import WelcomeSection from '../components/home/WelcomeSection'
import QuickLinks from '../components/home/QuickLinks'
import LocationContact from '../components/home/LocationContact'

export default function HomePage() {
  return (
    <div>
      <Hero hero={home.hero} />
      <WelcomeSection welcome={home.welcome} />
      <QuickLinks links={home.quickLinks} />
      <LocationContact data={home.locationContact} />
    </div>
  )
}
