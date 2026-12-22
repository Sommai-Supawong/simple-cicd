import { ArrowUpRight, GitFork } from 'lucide-react'
import { github } from '../portfolio.js'

export default function Contact() {
  return (
    <section id="contact" className="section panel contact" tabIndex={-1} aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title">Get in touch</h2>
        <p>Find me and my projects on GitHub.</p>
      </div>
      <a className="button primary" href={github}><GitFork aria-hidden="true" size={19} /> GitHub Profile <ArrowUpRight aria-hidden="true" size={17} /></a>
    </section>
  )
}
