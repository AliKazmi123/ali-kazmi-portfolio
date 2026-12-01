import { useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import ResumeButton from '../components/ResumeButton'
import SiteLogo from './SiteLogo'

const anchors = [['github', 'GitHub'], ['work', 'Work'], ['experience', 'Experience'], ['about', 'About'], ['contact', 'Contact']]

export default function Navbar() {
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
        <SiteLogo />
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
