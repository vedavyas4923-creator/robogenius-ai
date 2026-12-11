import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const projects = [
  ['Obstacle Avoiding Robot', 'Beginner', 'Ultrasonic sensor + motors'],
  ['RFID Smart Door Lock', 'Intermediate', 'RFID + servo + Arduino'],
  ['AI Object Detection Robot', 'Advanced', 'Camera + computer vision'],
]
const cats = ['Arduino', 'ESP32', 'Sensors & Motors', 'Python Robotics', 'AI & Vision', 'PictoBlox']

export default function Home() {
  return (
    <div className="page">
      <section className="hero">
        <motion.div className="orb" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}>
          <div className="ring r1" /><div className="ring r2" /><div className="core">J</div>
        </motion.div>
        <h1 className="glow-title">ROBOGENIUS <span>AI</span></h1>
        <p className="tag">Your Personal Robotics Intelligence System</p>
        <p className="slogan">“Imagine it. Program it. Build it.”</p>
        <div className="row">
          <Link to="/jarvis" className="btn primary">Talk to JARVIS</Link>
          <a href="#projects" className="btn">Explore Projects</a>
        </div>
      </section>

      <section className="glass intro">
        <h2>Meet JARVIS</h2>
        <p>An AI robotics engineer and teacher. Ask for Arduino code, wiring help, debugging, project ideas or simple explanations at Beginner, Intermediate or Advanced level.</p>
      </section>

      <section id="projects">
        <h2>Featured Projects</h2>
        <div className="grid">
          {projects.map(([t, l, d], i) => (
            <motion.div key={t} className="card glass" whileHover={{ y: -6 }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * .1 }} viewport={{ once: true }}>
              <span className={`badge ${l}`}>{l}</span><h3>{t}</h3><p>{d}</p>
              <Link to="/jarvis" className="link">Ask JARVIS how to build it →</Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section>
        <h2>Learning Categories</h2>
        <div className="chips">{cats.map((c) => <span key={c} className="chip glass">{c}</span>)}</div>
      </section>
    </div>
  )
}
