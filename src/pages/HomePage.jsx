import About from '../components/About'
import Contact from '../components/Contact'
import Experience from '../components/Experience'
import Hero from '../components/hero/Hero'
import Projects from '../components/projects/Projects'
import Recommendations from '../components/Recommendations'
import SiteLayout from '../layout/SiteLayout'

export default function HomePage() {
  return (
    <SiteLayout>
      <Hero />
      <Projects />
      <Experience />
      <About />
      <Recommendations />
      <Contact />
    </SiteLayout>
  )
}
