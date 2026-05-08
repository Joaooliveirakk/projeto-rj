import SiteLayout from '../components/layout/SiteLayout'
import VerticalHero from '../components/dr-remizio-junior/VerticalHero'
import AboutVRJ from '../components/dr-remizio-junior/AboutVRJ'
import FrentesVRJ from '../components/dr-remizio-junior/FrentesVRJ'
import DifferentialsVRJ from '../components/dr-remizio-junior/DifferentialsVRJ'
import JourneyVRJ from '../components/dr-remizio-junior/JourneyVRJ'
import CtaFinalVRJ from '../components/dr-remizio-junior/CtaFinalVRJ'
import { useRevealOnIntersect } from '../hooks/useRevealOnIntersect'
import '../styles/vertical-dr-remizio.css'

export default function DrRemizioJunior() {
  useRevealOnIntersect(null, { threshold: 0.1, mode: 'self' })

  return (
    <SiteLayout
      pageClassName="vrj-page"
      navTheme="light"
      navShowPatientArea
    >
      <>
        <VerticalHero />
        <AboutVRJ />
        <FrentesVRJ />
        <DifferentialsVRJ />
        <JourneyVRJ />
        <CtaFinalVRJ />
      </>
    </SiteLayout>
  )
}
