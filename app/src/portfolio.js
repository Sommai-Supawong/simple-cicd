export const name = 'Sommai Supawong'
export const version = 'v1.0.0'
export const github = 'https://github.com/Sommai-Supawong'
export const repository = `${github}/simple-cicd`

export const navigation = ['Home', 'About', 'Skills', 'Projects', 'Contact'].map((label) => ({
  label,
  href: `#${label.toLowerCase()}`,
}))

export const skills = [
  { name: 'Frontend', icon: 'code', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { name: 'Design', icon: 'design', items: ['Figma', 'UX/UI', 'Prototyping'] },
  { name: 'Development Tools', icon: 'tools', items: ['Git', 'GitHub', 'VS Code'] },
  { name: 'DevOps Learning', icon: 'workflow', items: ['GitHub Actions', 'CI/CD', 'Docker fundamentals'] },
]

export const projects = [
  {
    id: 'interview',
    name: 'InterviewX',
    description: 'An AI-powered mock interview platform. My role spans UX/UI and frontend, with an emphasis on user-centered design, prototyping, and frontend development.',
    tags: ['UX/UI', 'Prototyping', 'Frontend'],
    url: `${github}/InterviewX-demo-uxui`,
  },
  {
    id: 'sports',
    name: 'VERSPORT',
    description: 'A customizable sports event management platform. The ongoing work includes responsive frontend, a public website, team management, and design planning.',
    tags: ['Responsive web', 'Team management'],
    status: 'In progress',
  },
  {
    id: 'portfolio',
    name: 'Simple CI/CD Portfolio',
    description: 'This React portfolio uses GitHub Actions to lint, test, build, and deploy to GitHub Pages.',
    tags: ['React', 'Vite', 'GitHub Actions'],
    url: repository,
  },
]

export const workflow = [
  { name: 'Source Code', icon: 'branch', detail: 'GitHub repository' },
  { name: 'Lint', icon: 'list', detail: 'ESLint checks' },
  { name: 'Test', icon: 'flask', detail: 'Vitest suite' },
  { name: 'Build', icon: 'box', detail: 'Vite production build' },
  { name: 'Deploy', icon: 'rocket', detail: 'GitHub Pages on main' },
]
