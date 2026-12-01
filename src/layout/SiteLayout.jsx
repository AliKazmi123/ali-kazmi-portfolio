import Navbar from './Navbar'
import SiteLogo from './SiteLogo'

export default function SiteLayout({ children }) {
  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">{children}</main>
      <footer className="footer">
        <div className="shell footer-shell">
          <SiteLogo />
          <span>© {new Date().getFullYear()} Ali Hussain Kazmi</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </div>
  )
}
