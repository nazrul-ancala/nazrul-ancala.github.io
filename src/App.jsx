import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar        from './components/Navbar'
import Footer        from './components/Footer'
import HomePage      from './pages/HomePage'
import ProjectDetail from './pages/ProjectDetail'

export default function App() {
  return (
    <HashRouter>
      <Navbar />
      <Routes>
        <Route path="/"                element={<HomePage />} />
        <Route path="/projects/:slug"  element={<ProjectDetail />} />
        {/* Unknown hash, e.g. a typed #projects: go home instead of a blank page */}
        <Route path="*"                element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </HashRouter>
  )
}
