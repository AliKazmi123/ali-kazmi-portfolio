import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/content'

export default function Contact() {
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
