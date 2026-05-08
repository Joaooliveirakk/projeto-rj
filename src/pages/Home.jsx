import SiteLayout from '../components/layout/SiteLayout'
import Hero from '../components/hub/Hero'
import AboutFounder from '../components/hub/AboutFounder'
import InstitutionalBlock from '../components/hub/InstitutionalBlock'
import PremiumCards from '../components/hub/PremiumCards'
import BrandClosing from '../components/hub/BrandClosing'

function Home() {
  return (
    <SiteLayout pageClassName="home-page theme-dark">
      <>
        <Hero />
        <AboutFounder />
        <PremiumCards />
        <InstitutionalBlock />
        <BrandClosing />
      </>
    </SiteLayout>
  )
}

export default Home
