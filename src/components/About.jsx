import { Braces, Cloud, Code2, Quote, RadioTower } from 'lucide-react'
import { skills } from '../data/content'
import Tags from './Tags'

const skillIcons = [Code2, Braces, Cloud, RadioTower]

export default function About() {
  return (
    <section className="section" id="about">
      <div className="shell">
        <div className="about-layout">
          <div className="section-head about-copy">
            <div className="eyebrow">ABOUT ME</div><h2>Full stack<br />development<span>.</span></h2>
            <p>I’m a Senior Software Developer with 5+ years of experience taking software from requirements and system design through to production. At Perto, I work on backend architecture, device integrations, and product features.</p>
            <p>My work spans live telemetry, type-safe enterprise SaaS, mobile applications, and AI-assisted tools. I work directly with product, data, and business stakeholders.</p>
            <a className="text-link" href="#recommendations"><Quote size={16} aria-hidden="true" /> Read recommendations</a>
          </div>
          <dl className="profile-facts">
            <div><dt>Education</dt><dd>Bachelor of Computer Science, UMT Lahore</dd><dd>3.76 / 4.0 GPA · German grade 1.3</dd></div>
            <div><dt>Languages</dt><dd>Urdu · Native</dd><dd>English · Professional</dd><dd>German · B1</dd></div>
          </dl>
        </div>
        <h3 className="stack-title">Technical toolkit</h3>
        <div className="skill-grid">{skills.map((skill, index) => {
          const Icon = skillIcons[index]
          return <article className="skill-card" key={skill.title}><Icon size={22} /><h4>{skill.title}</h4><Tags items={skill.tags} /></article>
        })}</div>
      </div>
    </section>
  )
}
