import { CodeXml, GraduationCap } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="section about-grid" tabIndex={-1} aria-labelledby="about-title">
      <div className="panel about-copy">
        <p className="eyebrow">Background</p>
        <h2 id="about-title">About me</h2>
        <p>I study Software Engineering at Nakhon Pathom Rajabhat University (NPRU). I’m interested in building practical, user-centered software.</p>
        <p>My focus is frontend development and UX/UI. I’m also learning software architecture fundamentals and how modern development workflows take code from an idea to a release.</p>
      </div>
      <div className="about-details">
        <div className="panel detail">
          <span className="tile-icon"><GraduationCap aria-hidden="true" size={22} /></span>
          <div><h3>Software Engineering</h3><p>Nakhon Pathom Rajabhat University</p></div>
        </div>
        <div className="panel detail">
          <span className="tile-icon"><CodeXml aria-hidden="true" size={21} /></span>
          <div><h3>Current focus</h3><p>Frontend development and UX/UI design</p></div>
        </div>
      </div>
    </section>
  )
}
