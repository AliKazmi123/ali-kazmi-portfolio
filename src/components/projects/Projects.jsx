import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { projects } from '../../data/content'
import useVisibleCards from '../../hooks/useVisibleCards'
import Tags from '../Tags'
import ProjectDialog from './ProjectDialog'
import ProjectVisual from './ProjectVisual'

const categories = ['All projects', ...new Set(projects.map((project) => project.category))]

export default function Projects() {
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
