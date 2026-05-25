import SiteLayout from '../components/layout/SiteLayout'
import VerticalHero from '../components/dr-remizio-junior/VerticalHero'
import AboutVRJ from '../components/dr-remizio-junior/AboutVRJ'
import FrentesVRJ from '../components/dr-remizio-junior/FrentesVRJ'
import JourneyVRJ from '../components/dr-remizio-junior/JourneyVRJ'
import CtaFinalVRJ from '../components/dr-remizio-junior/CtaFinalVRJ'
import MobileStickyCTA from '../components/dr-remizio-junior/MobileStickyCTA'
import { useRevealOnIntersect } from '../hooks/useRevealOnIntersect'
import '../styles/vertical-dr-remizio.css'

export default function DrRemizioJunior() {
  useRevealOnIntersect(null, { threshold: 0.1, mode: 'self' })

  return (
    <SiteLayout
      pageClassName="vrj-page"
      navTheme="light"
      navShowPatientArea
      navClinicMode
    >
      <>
        <VerticalHero />
        <AboutVRJ />
        <FrentesVRJ />
        <JourneyVRJ />
        <CtaFinalVRJ />
        <MobileStickyCTA />
      </>
    </SiteLayout>
  )
}
