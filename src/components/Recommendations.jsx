import { ChevronDown, Linkedin, Quote } from 'lucide-react'
import { profile } from '../data/content'
import { recommendations } from '../data/recommendations'
import useVisibleCards from '../hooks/useVisibleCards'

const recommendationDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' })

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

export default function Recommendations() {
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
