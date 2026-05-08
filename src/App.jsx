import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import DrRemizioJunior from './pages/DrRemizioJunior'
import RJAutor from './pages/RJAutor'
import RJAcademy from './pages/RJAcademy'
import ScrollToTop from './components/shared/ScrollToTop'
import { siteRoutes } from './config/routes'

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path={siteRoutes.home.path} element={<Home />} />
        <Route
          path={siteRoutes.drRemizioJunior.path}
          element={<DrRemizioJunior />}
        />
        <Route path={siteRoutes.autor.path} element={<RJAutor />} />
        <Route path={siteRoutes.rjAcademy.path} element={<RJAcademy />} />
        <Route
          path="*"
          element={<Navigate to={siteRoutes.home.path} replace />}
        />
      </Routes>
    </>
  )
}

export default App
