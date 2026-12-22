import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { darkPreference, getSavedTheme, themeKey } from '../theme.js'

export default function ThemeToggle() {
  const [savedTheme, setSavedTheme] = useState(getSavedTheme)
  const [systemDark, setSystemDark] = useState(() => window.matchMedia(darkPreference).matches)
  const theme = savedTheme ?? (systemDark ? 'dark' : 'light')
  const dark = theme === 'dark'
  const label = dark ? 'Switch to light theme' : 'Switch to dark theme'

  useEffect(() => {
    const preference = window.matchMedia(darkPreference)
    function updateSystemTheme(event) {
      setSystemDark(event.matches)
    }
    preference.addEventListener('change', updateSystemTheme)
    return () => preference.removeEventListener('change', updateSystemTheme)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggleTheme() {
    const nextTheme = dark ? 'light' : 'dark'
    setSavedTheme(nextTheme)
    try {
      window.localStorage.setItem(themeKey, nextTheme)
    } catch {
      // The selected theme still works for the current visit.
    }
  }

  return (
    <button className="icon-button" type="button" aria-label={label} title={label} onClick={toggleTheme}>
      {dark ? <Sun aria-hidden="true" size={19} /> : <Moon aria-hidden="true" size={19} />}
    </button>
  )
}
