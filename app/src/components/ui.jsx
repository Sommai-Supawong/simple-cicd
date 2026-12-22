import { paths } from './iconPaths.js'
import { colors } from '../data/content.js'

const categoryIcons = ['code', 'market', 'chart', 'bag']

export function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}

export function Brand() {
  return (
    <>
      <svg viewBox="0 0 36 36" fill="none" strokeLinecap="round" strokeWidth="5" aria-hidden="true">
        <path stroke="#4786ff" d="M11 5h14M5 12h10m7 0h9M4 19h6m7 0h14" />
        <path stroke="currentColor" d="M11 31v-5h14" />
      </svg>
      <span>Interview<b>X</b></span>
    </>
  )
}

export function Button({ children, className = 'primary', ...props }) {
  return <button type="button" className={className} {...props}>{children}</button>
}

export function Tag({ children }) {
  return <div className="tag">{children}</div>
}

export function CategoryIcon({ category }) {
  return <span className="ico" style={{ color: colors[category] }}><Icon name={categoryIcons[category]} /></span>
}
