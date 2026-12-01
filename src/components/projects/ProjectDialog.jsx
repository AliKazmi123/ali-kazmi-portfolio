import { useEffect, useRef } from 'react'
import { ExternalLink, X } from 'lucide-react'
import Tags from '../Tags'

export default function ProjectDialog({ project, onClose }) {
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
