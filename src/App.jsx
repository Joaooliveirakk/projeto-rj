import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import DrRemizioJunior from './pages/DrRemizioJunior'
import RJAutor from './pages/RJAutor'
import ScrollToTop from './components/shared/ScrollToTop'
import { siteRoutes } from './config/routes'

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path={siteRoutes.drRemizioJunior.path} element={<DrRemizioJunior />} />
        <Route path={siteRoutes.home.path} element={<Home />} />
        <Route path={siteRoutes.autor.path} element={<RJAutor />} />
        <Route path={siteRoutes.rjAcademy.path} element={<Navigate to="/" replace />} />
        {/* Redirect 301 para não quebrar links externos antigos */}
        <Route path="/dr-remizio-junior" element={<Navigate to="/" replace />} />
        <Route
          path="*"
          element={<Navigate to={siteRoutes.drRemizioJunior.path} replace />}
        />
      </Routes>
    </>
  )
}

export default App
