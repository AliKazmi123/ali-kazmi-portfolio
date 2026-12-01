import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { animated, useSpring } from '@react-spring/web'
import {
  Activity, AudioLines, Braces, Building2, CalendarDays, Check, ChevronDown, Cloud, Code2, Copy,
  Download, ExternalLink, Github, Linkedin, Mail, MapPin, Menu, Quote, RadioTower, Workflow, X,
} from 'lucide-react'
import GitHubActivity, { GitHubRepositories } from './GitHubActivity'
import { experience, profile, projects, skills } from './content'
import { recommendations } from './recommendations'
import './styles.css'

const WorkstationScene = lazy(() => import('./WorkstationScene'))

const anchors = [['github', 'GitHub'], ['work', 'Work'], ['experience', 'Experience'], ['about', 'About'], ['contact', 'Contact']]
const categories = ['All projects', ...new Set(projects.map((project) => project.category))]
const cardsPerPage = 6
const skillIcons = [Code2, Braces, Cloud, RadioTower]
const recommendationDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' })

function useReducedMotion() {
  const preference = '(prefers-reduced-motion: reduce)'
  const [reduced, setReduced] = useState(() => window.matchMedia(preference).matches)
  useEffect(() => {
    const query = window.matchMedia(preference)
    const update = (event) => setReduced(event.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduced
}

function Logo() {
  return <a className="logo" href="#top" aria-label="Ali Hussain Kazmi, home"><span>AK</span><strong>Ali Kazmi</strong></a>
}

function ResumeButton({ className = 'button button-secondary', label = 'Download résumé' }) {
  return <a className={className} href={profile.resume} download><Download size={16} aria-hidden="true" />{label}</a>
}

function Header() {
  const [expanded, setExpanded] = useState(false)
  const menuToggle = useRef(null)
  return (
    <header className="header" onKeyDown={(event) => {
      if (event.key === 'Escape' && expanded) {
        setExpanded(false)
        menuToggle.current?.focus()
      }
    }}>
      <div className="shell nav-shell">
        <Logo />
        <button className="menu-toggle" ref={menuToggle} type="button" aria-expanded={expanded} aria-controls="site-navigation" aria-label={expanded ? 'Close menu' : 'Open menu'} onClick={() => setExpanded(!expanded)}>
          {expanded ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav id="site-navigation" aria-label="Primary navigation" className={expanded ? 'nav is-open' : 'nav'}>
          {anchors.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setExpanded(false)}>{label}</a>)}
        </nav>
        <ResumeButton className="button nav-resume" label="Résumé" />
      </div>
    </header>
  )
}

function Hero({ reduced }) {
  const enter = useSpring({
    from: { opacity: 0, y: 14 },
    to: { opacity: 1, y: 0 },
    immediate: reduced,
    config: { tension: 180, friction: 25 },
  })

  return (
    <section className="hero" aria-labelledby="intro-title">
      <div className="shell hero-shell">
        <animated.div className="hero-intro" style={enter}>
          <p className="hero-role">Senior Software Developer</p>
          <h1 id="intro-title">Ali Hussain Kazmi</h1>
          <p className="hero-description">I develop building management systems, B2B SaaS, and mobile applications.</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">Selected work</a><ResumeButton /></div>
          <div className="hero-meta">
            <span><MapPin size={16} aria-hidden="true" /> Berlin, Germany</span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} aria-hidden="true" /> LinkedIn</a>
          </div>
        </animated.div>
        <div className="hero-stage" aria-hidden="true">
          <img className="workstation-image" src={import.meta.env.BASE_URL + 'assets/developer-workstation.webp'} alt="" width="960" height="611" />
          <Suspense fallback={null}><WorkstationScene still={reduced} /></Suspense>
        </div>
        <GitHubActivity />
        <GitHubRepositories />
      </div>
    </section>
  )
}

const screens = {
  iota: { className: 'iota', label: 'Building telemetry', metric: 'Energy usage', value: '24.8 kWh', icon: Building2, bars: [34, 50, 39, 60, 48, 75, 56, 82, 68, 93, 73, 85] },
  flipsight: { className: 'flipsight', label: 'Qualifications', metric: 'Training status', value: 'Overview', icon: Check },
  vessel: { className: 'vessel', label: 'Vessel analytics', metric: 'Speed over ground', value: '12.4 kn', icon: Activity, bars: [47, 41, 52, 47, 58, 55, 63, 72, 58, 76, 67, 79] },
  crew: { className: 'vessel', label: 'Crew transfers', metric: 'Operations', value: 'Daily log', icon: RadioTower },
  paaq: { className: 'paaq', label: 'Expert Q&A', metric: 'Conversations', value: 'Explore', icon: AudioLines },
  diabetes: { className: 'diabetes', label: 'Health education', metric: 'Learning', value: 'Your plan', icon: Activity },
  rpa: { className: 'automation', label: 'Bot modeling', metric: 'Automation', value: 'Workflow', icon: Workflow },
  unilinq: { className: 'campus', label: 'Campus life', metric: 'Communities', value: 'Upcoming events', icon: CalendarDays },
}

function ProjectVisual({ project }) {
  const { className, label, metric, value, icon: Icon, bars } = screens[project.id]
  return (
    <div className={'project-visual ' + className} aria-hidden="true">
      <div className="mockup">
        <div className="mockup-top"><Icon size={12} /><span>{label}</span><i /><i /><i /></div>
        <div className="mockup-body">
          <div className="mockup-rail"><i /><i /><i /><i /></div>
          <div className="mockup-main">
            <div className="mockup-metric">{metric}</div>
            <b>{value}</b>
            {bars
              ? <div className="mockup-chart">{bars.map((height, index) => <i key={index} style={{ height: height + '%' }} />)}</div>
              : <div className="mockup-list">{[0, 1, 2].map((row) => <div key={row}><i /><span /><b /></div>)}</div>}
          </div>
        </div>
      </div>
      <div className="visual-caption">Concept illustration</div>
    </div>
  )
}

function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null)

  useEffect(() => {
    if (project && !dialog.current.open) dialog.current.showModal()
    if (!project && dialog.current.open) dialog.current.close()
  }, [project])

  return (
    <dialog className="project-dialog" ref={dialog} onClose={onClose} aria-labelledby="project-dialog-title" onClick={(event) => {
      if (event.target === event.currentTarget) {
        const bounds = event.currentTarget.getBoundingClientRect()
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) event.currentTarget.close()
      }
    }}>
      {project && <>
        <button type="button" className="close-dialog" onClick={() => dialog.current.close()} aria-label="Close project details"><X size={22} /></button>
        <div className="eyebrow">{project.category}</div>
        <h2 id="project-dialog-title">{project.name}</h2>
        <p>{project.summary}</p>
        <h3>My contributions</h3>
        <ul>{project.contributions.map((item) => <li key={item}>{item}</li>)}</ul>
        <Tags items={project.stack} />
        {project.url && <a className="text-link" href={project.url} target="_blank" rel="noreferrer"><ExternalLink size={16} /> {project.linkLabel ?? 'Project website'}</a>}
      </>}
    </dialog>
  )
}

function Tags({ items }) {
  return <ul className="tags" aria-label="Technologies">{items.map((item) => <li key={item}>{item}</li>)}</ul>
}

function useVisibleCards(entries) {
  const [limit, setLimit] = useState(cardsPerPage)
  const gridRef = useRef(null)
  const nextIndex = useRef(null)

  useEffect(() => {
    if (nextIndex.current === null) return
    gridRef.current?.children[nextIndex.current]?.focus()
    nextIndex.current = null
  }, [limit])

  function loadMore() {
    nextIndex.current = limit
    setLimit(limit + cardsPerPage)
  }

  return { cards: entries.slice(0, limit), gridRef, hasMore: limit < entries.length, loadMore }
}

function Projects() {
  const [category, setCategory] = useState(categories[0])
  const [project, setProject] = useState(null)
  const matching = category === categories[0]
    ? projects
    : projects.filter((entry) => entry.category === category)
  const { cards, gridRef, hasMore, loadMore } = useVisibleCards(matching)

  return (
    <section className="section work" id="work">
      <div className="shell">
        <div className="section-head work-head">
          <div><div className="eyebrow">PORTFOLIO</div><h2>Selected work<span>.</span></h2></div>
          <p>Projects in IoT, enterprise SaaS, maritime analytics, mobile apps, and automation.</p>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
        <div className="project-grid" id="project-list" ref={gridRef}>
          {cards.map((entry) => (
            <article key={entry.id} className="project-card" tabIndex={-1} aria-labelledby={entry.id + '-project-title'}>
              <ProjectVisual project={entry} />
              <div className="project-copy">
                <div className="project-domain">{entry.domain}</div>
                <h3 id={entry.id + '-project-title'}>{entry.name}</h3>
                <p>{entry.summary}</p>
                <Tags items={entry.stack.slice(0, 3)} />
                <button type="button" className="text-link" onClick={() => setProject(entry)}>View project <ChevronDown size={15} /></button>
              </div>
            </article>
          ))}
        </div>
        {hasMore && (
          <div className="more-cards">
            <button className="button button-secondary" type="button" aria-controls="project-list" onClick={loadMore}>Load more projects</button>
          </div>
        )}
      </div>
      <ProjectDialog project={project} onClose={() => setProject(null)} />
    </section>
  )
}

function Experience() {
  return (
    <section className="section alternate" id="experience">
      <div className="shell split">
        <div className="section-head">
          <h2>Experience<span>.</span></h2>
          <a className="text-link" href={profile.resume} target="_blank" rel="noreferrer"><ExternalLink size={16} /> View full résumé</a>
        </div>
        <ol className="timeline">
          {experience.map((job, index) => (
            <li key={job.company + job.role}>
              <details open={index === 0 ? true : undefined}>
                <summary><span><span className="timeline-period">{job.period}</span><strong>{job.role}</strong><span className="company">{job.company} · {job.where}</span></span><ChevronDown size={20} /></summary>
                <div className="job-details">
                  <ul>{job.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                  <a className="text-link" href={job.url} target="_blank" rel="noreferrer"><ExternalLink size={15} aria-hidden="true" /> Company website</a>
                </div>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function About() {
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

function RecommendationCard({ entry }) {
  const [opening, ...remaining] = entry.paragraphs
  return (
    <article className="recommendation-card" tabIndex={-1} aria-labelledby={entry.id + '-name'}>
      <header className="recommendation-author">
        <div>
          <h3 id={entry.id + '-name'}>
            {entry.url ? (
              <a href={entry.url} target="_blank" rel="noreferrer">{entry.name}<Linkedin size={15} aria-hidden="true" /></a>
            ) : entry.name}
          </h3>
          <p>{entry.role}</p>
        </div>
        <Quote size={21} aria-hidden="true" />
      </header>
      <p className="recommendation-meta">
        <span>{entry.relationship}</span>
        <time dateTime={entry.date}>{recommendationDate.format(new Date(entry.date))}</time>
        {entry.excerpt && <span>Excerpt</span>}
      </p>
      <blockquote cite={profile.recommendations}><p>{opening}</p></blockquote>
      {remaining.length > 0 && (
        <details>
          <summary className="text-link">
            <span className="when-collapsed">Read more</span><span className="when-expanded">Show less</span>
            <ChevronDown size={16} aria-hidden="true" />
          </summary>
          <blockquote cite={profile.recommendations}>
            {remaining.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </blockquote>
        </details>
      )}
    </article>
  )
}

function Recommendations() {
  const { cards, gridRef, hasMore, loadMore } = useVisibleCards(recommendations)

  return (
    <section className="recommendations shell" id="recommendations" aria-labelledby="recommendations-title">
      <div className="recommendations-header">
        <div>
          <h2 id="recommendations-title">Recommendations<span>.</span></h2>
          <p>Feedback from teammates, classmates, and instructors on LinkedIn.</p>
        </div>
        <a className="button button-secondary" href={profile.recommendations} target="_blank" rel="noreferrer">
          <Linkedin size={17} aria-hidden="true" /> View all on LinkedIn
        </a>
      </div>
      <div className="recommendation-grid" id="recommendation-list" ref={gridRef}>
        {cards.map((entry) => <RecommendationCard entry={entry} key={entry.id} />)}
      </div>
      {hasMore && (
        <div className="more-cards">
          <button className="button button-secondary" type="button" aria-controls="recommendation-list" onClick={loadMore}>Load more recommendations</button>
        </div>
      )}
    </section>
  )
}

function Contact() {
  const [copyStatus, setCopyStatus] = useState('')
  const clearStatus = useRef(0)
  useEffect(() => () => clearTimeout(clearStatus.current), [])
  async function copyEmail() {
    clearTimeout(clearStatus.current)
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyStatus('Email copied')
    } catch {
      setCopyStatus('Use the email link to get in touch')
    }
    clearStatus.current = setTimeout(() => setCopyStatus(''), 3500)
  }
  return (
    <section className="section contact" id="contact">
      <div className="shell contact-panel">
        <div className="eyebrow">GET IN TOUCH</div>
        <h2>Let’s talk engineering<span>.</span></h2>
        <p>Have a role, a project, or an interesting engineering problem in mind? I’d love to hear from you.</p>
        <div className="contact-buttons">
          <a className="button button-primary" href={'mailto:' + profile.email}><Mail size={17} /> Email me</a>
          <a className="button button-secondary" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
          <a className="button button-secondary" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
        </div>
        <div className="email-row"><a href={'mailto:' + profile.email}>{profile.email}</a><button type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">{copyStatus === 'Email copied' ? <Check size={16} /> : <Copy size={16} />}</button></div>
        <div className="copy-status" role="status">{copyStatus}</div>
      </div>
    </section>
  )
}

function App() {
  const reduced = useReducedMotion()
  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero reduced={reduced} />
        <Projects />
        <Experience />
        <About />
        <Recommendations />
        <Contact />
      </main>
      <footer className="footer"><div className="shell footer-shell"><Logo /><span>© {new Date().getFullYear()} Ali Hussain Kazmi</span><a href="#top">Back to top</a></div></footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
