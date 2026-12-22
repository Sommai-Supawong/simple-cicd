import { ArrowUpRight } from 'lucide-react'
import { github, name, version } from '../portfolio.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <a className="footer-brand" href="#home">{name}<span className="brand-dot">.</span></a>
        <div>
          <a href={github}>GitHub <ArrowUpRight aria-hidden="true" size={14} /></a>
          <span className="version">{version}</span>
        </div>
      </div>
    </footer>
  )
}
