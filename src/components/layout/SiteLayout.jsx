import Navbar from '../shared/Navbar'
import Footer from '../shared/Footer'

export default function SiteLayout({
  children,
  pageClassName,
  navTheme = 'dark',
  navShowPatientArea = false,
  navClinicMode = false,
}) {
  return (
    <div className={pageClassName}>
      <Navbar theme={navTheme} showPatientArea={navShowPatientArea} clinicMode={navClinicMode} />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
