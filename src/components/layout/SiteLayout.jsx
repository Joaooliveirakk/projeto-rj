import Navbar from '../shared/Navbar'
import Footer from '../shared/Footer'

export default function SiteLayout({
  children,
  pageClassName,
  navTheme = 'dark',
  navShowPatientArea = false,
}) {
  return (
    <div className={pageClassName}>
      <Navbar theme={navTheme} showPatientArea={navShowPatientArea} />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
