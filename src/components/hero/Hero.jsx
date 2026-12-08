import { lazy, Suspense } from 'react'
import { animated, useSpring } from '@react-spring/web'
import { Linkedin, MapPin } from 'lucide-react'
import GitHubActivity, { GitHubRepositories } from '../github/GitHubActivity'
import ResumeButton from '../ResumeButton'
import { profile } from '../../data/content'
import useReducedMotion from '../../hooks/useReducedMotion'

const WorkstationScene = lazy(() => import('./WorkstationScene'))

export default function Hero() {
  const reduced = useReducedMotion()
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
          <div className="hero-identity">
            <div className="hero-portrait">
              <img src={import.meta.env.BASE_URL + 'assets/Portfolio.png'} alt="Portrait of Ali Hussain Kazmi" width="1254" height="1254" fetchPriority="high" />
            </div>
            <div>
              <h1 id="intro-title">Ali Hussain Kazmi</h1>
              <p className="hero-role">Senior Software Developer</p>
            </div>
          </div>
          <p className="hero-description">I develop building management systems, B2B SaaS, and mobile applications.</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">Selected work</a><ResumeButton /></div>
          <div className="hero-meta">
            <span><MapPin size={16} aria-hidden="true" /> Berlin, Germany</span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} aria-hidden="true" /> LinkedIn</a>
          </div>
        </animated.div>
        <div className="workstation-stage" aria-hidden="true">
          <img className="workstation-image" src={import.meta.env.BASE_URL + 'assets/developer-workstation.webp'} alt="" width="960" height="611" />
          <Suspense fallback={null}><WorkstationScene still={reduced} /></Suspense>
        </div>
        <GitHubActivity />
        <GitHubRepositories />
      </div>
    </section>
  )
}
