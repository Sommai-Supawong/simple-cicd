import { ArrowDownRight, ArrowUpRight, GitFork, MapPin } from 'lucide-react'
import artwork from '../assets/code-glass.webp'
import { github } from '../portfolio.js'

export default function Hero() {
  return (
    <section id="home" className="hero" tabIndex={-1} aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-role"><span aria-hidden="true" /> Software Engineering Student</p>
        <h1 id="hero-title">Sommai <span>Supawong</span></h1>
        <p className="hero-focus">Frontend Development <span> / </span> UX/UI Design <span> / </span> Software Engineering</p>
        <div className="actions">
          <a className="button primary" href="#projects">View Projects <ArrowDownRight aria-hidden="true" size={18} /></a>
          <a className="button secondary" href={github}><GitFork aria-hidden="true" size={19} /> GitHub <ArrowUpRight aria-hidden="true" size={15} /></a>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <img src={artwork} alt="" fetchPriority="high" />
      </div>
      <p className="hero-location"><MapPin aria-hidden="true" size={16} /> Nakhon Pathom Rajabhat University</p>
    </section>
  )
}
