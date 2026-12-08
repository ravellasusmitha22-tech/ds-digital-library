import { useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import { StoreProvider } from './lib/store'
import Home from './pages/Home'
import Subjects from './pages/Subjects'
import Modules from './pages/Modules'
import Labs from './pages/Labs'
import Playground from './pages/Playground'
import Hackathons from './pages/Hackathons'
import Projects from './pages/Projects'
import Skills from './pages/Skills'
import Careers from './pages/Careers'
import IdCard from './pages/IdCard'
import About from './pages/About'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/subjects" element={<Subjects />} />
            <Route path="/modules" element={<Modules />} />
            <Route path="/labs" element={<Labs />} />
            <Route path="/playground" element={<Playground />} />
            <Route path="/hackathons" element={<Hackathons />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/id" element={<IdCard />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Layout>
      </HashRouter>
    </StoreProvider>
  )
}
