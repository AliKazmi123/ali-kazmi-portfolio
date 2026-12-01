import { ChevronDown, ExternalLink } from 'lucide-react'
import { experience, profile } from '../data/content'

export default function Experience() {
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
