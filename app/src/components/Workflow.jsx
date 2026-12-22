import { ArrowRight, ArrowUpRight, Box, FlaskConical, GitBranch, ListChecks, Rocket } from 'lucide-react'
import { repository, workflow } from '../portfolio.js'

const icons = { branch: GitBranch, list: ListChecks, flask: FlaskConical, box: Box, rocket: Rocket }

export default function Workflow() {
  return (
    <section id="workflow" className="section panel workflow" aria-labelledby="workflow-title">
      <div className="workflow-header">
        <div>
          <h2 id="workflow-title">Development workflow</h2>
          <p>How this portfolio moves from source code to GitHub Pages.</p>
        </div>
        <a className="project-link" href={`${repository}/actions`}>View GitHub Actions <ArrowUpRight aria-hidden="true" size={17} /></a>
      </div>
      <ol className="workflow-steps" aria-label="Illustration of the deployment pipeline">
        {workflow.map(({ name, icon, detail }, index) => {
          const Icon = icons[icon]
          return (
            <li key={name}>
              {index > 0 && <ArrowRight className="step-arrow" aria-hidden="true" size={16} />}
              <span className="tile-icon"><Icon aria-hidden="true" size={19} /></span>
              <h3>{name}</h3>
              <p>{detail}</p>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
