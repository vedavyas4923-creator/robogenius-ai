import { Routes, Route, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Particles from './components/Particles.jsx'
import Home from './pages/Home.jsx'
import Jarvis from './pages/Jarvis.jsx'

const links = [['/', 'Home'], ['/jarvis', 'JARVIS AI']]

export default function App() {
  const loc = useLocation()
  return (
    <>
      <Particles />
      <header className="nav glass">
        <NavLink to="/" className="logo">ROBO<span>GENIUS</span> AI</NavLink>
        <nav>{links.map(([to, t]) => <NavLink key={to} to={to} end>{t}</NavLink>)}</nav>
      </header>
      <AnimatePresence mode="wait">
        <motion.main key={loc.pathname} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/jarvis" element={<Jarvis />} />
            <Route path="*" element={<div className="page center"><h2>404 — Signal lost</h2></div>} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <footer className="footer">© ROBOGENIUS AI — Imagine it. Program it. Build it.</footer>
    </>
  )
}
