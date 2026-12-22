export const themeKey = 'portfolio-theme'
export const darkPreference = '(prefers-color-scheme: dark)'

export function getSavedTheme() {
  try {
    const value = window.localStorage.getItem(themeKey)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}
