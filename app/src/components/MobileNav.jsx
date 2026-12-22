import { Menu, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { navigation } from '../portfolio.js'

export default function MobileNav() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)

  function closeOnEscape(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggleRef.current.focus()
    }
  }

  function followLink(event) {
    const section = document.getElementById(event.currentTarget.hash.slice(1))
    section?.focus({ preventScroll: true })
    setOpen(false)
  }

  return (
    <div className="mobile-navigation" onKeyDown={closeOnEscape}>
      <button
        type="button"
        className="icon-button"
        aria-controls="mobile-menu"
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
        ref={toggleRef}
        onClick={() => setOpen(!open)}
      >
        {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
      </button>
      <nav id="mobile-menu" className="mobile-menu" aria-label="Main navigation" hidden={!open}>
        {navigation.map(({ href, label }) => (
          <a key={href} href={href} onClick={followLink}>{label}</a>
        ))}
      </nav>
    </div>
  )
}
