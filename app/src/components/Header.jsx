import { CodeXml } from 'lucide-react'
import { name, navigation } from '../portfolio.js'
import MobileNav from './MobileNav.jsx'
import ThemeToggle from './ThemeToggle.jsx'

export default function Header() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="wordmark" href="#home" aria-label={`${name} home`}>
          <span className="brand-icon"><CodeXml aria-hidden="true" size={19} /></span>
          <span>sommai<span className="brand-dot">.</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="header-controls">
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
