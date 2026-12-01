import { Download } from 'lucide-react'
import { profile } from '../data/content'

export default function ResumeButton({ className = 'button button-secondary', label = 'Download résumé' }) {
  return <a className={className} href={profile.resume} download><Download size={16} aria-hidden="true" />{label}</a>
}
