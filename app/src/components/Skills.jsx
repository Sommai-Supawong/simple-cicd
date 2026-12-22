import { CodeXml, PanelsTopLeft, Terminal, Workflow as WorkflowIcon } from 'lucide-react'
import { skills } from '../portfolio.js'

const icons = { code: CodeXml, design: PanelsTopLeft, tools: Terminal, workflow: WorkflowIcon }

export default function Skills() {
  return (
    <section id="skills" className="section" tabIndex={-1} aria-labelledby="skills-title">
      <div className="section-heading"><h2 id="skills-title">Technical skills</h2></div>
      <div className="skills-grid">
        {skills.map(({ name, icon, items }) => {
          const Icon = icons[icon]
          return (
            <article className="panel skill-card" key={name}>
              <span className="tile-icon"><Icon aria-hidden="true" size={21} /></span>
              <h3>{name}</h3>
              <ul className="tags">{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}
