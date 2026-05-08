import SiteLayout from '../components/layout/SiteLayout'
import AcademyHero from '../components/rj-academy/AcademyHero'
import AcademyMethod from '../components/rj-academy/AcademyMethod'
import CourseOverview from '../components/rj-academy/CourseOverview'
import Curriculum from '../components/rj-academy/Curriculum'
import Differentials from '../components/rj-academy/Differentials'
import Instructor from '../components/rj-academy/Instructor'
import TargetAudience from '../components/rj-academy/TargetAudience'
import Certification from '../components/rj-academy/Certification'
import AcademyCtaFinal from '../components/rj-academy/AcademyCtaFinal'
import '../styles/vertical-rj-academy.css'

function RJAcademy() {
  return (
    <SiteLayout pageClassName="rj-academy-page" navTheme="light">
      <>
        <AcademyHero />
        <AcademyMethod />
        <CourseOverview />
        <Curriculum />
        <Differentials />
        <Instructor />
        <TargetAudience />
        <Certification />
        <AcademyCtaFinal />
      </>
    </SiteLayout>
  )
}

export default RJAcademy
