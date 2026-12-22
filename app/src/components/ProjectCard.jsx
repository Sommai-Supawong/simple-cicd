import { ArrowUpRight, GitBranch, GitFork, Mic, Trophy } from 'lucide-react'

const coverIcons = { interview: Mic, sports: Trophy, portfolio: GitBranch }

export default function ProjectCard({ project }) {
  const { id, name, description, status, tags, url } = project
  const CoverIcon = coverIcons[id]

  return (
    <article className="panel project-card">
      <div className={`project-art ${id}-art`} aria-hidden="true">
        <div className="project-orbit"><CoverIcon size={41} strokeWidth={1.45} /></div>
      </div>
      <div className="project-content">
        {status && <p className="project-status"><span aria-hidden="true" />{status}</p>}
        <h3>{name}</h3>
        <p>{description}</p>
        <ul className="tags">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        {url && (
          <a className="project-link" href={url} aria-label={`View ${name} repository`}>
            <GitFork aria-hidden="true" size={17} /> View repository <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        )}
      </div>
    </article>
  )
}
