import { ArrowUp } from 'lucide-react'
import MinimalHero from './components/Hero/MinimalHero'
import SharedWindow from './components/Tabs/SharedWindow'
import { portfolioData } from './data/portfolioData'

export default function App() {
  return (
    <div className="portfolio-shell" id="top">
      <a className="skip-link" href="#work">Skip to portfolio sections</a>
      <main>
        <MinimalHero personal={portfolioData.personal} />
        <SharedWindow portfolioData={portfolioData} />
      </main>
      <footer className="portfolio-footer">
        <span>© 2026 {portfolioData.personal.name}</span>
        <a className="inline-link" href="#top">Back to top <ArrowUp aria-hidden="true" size={14} /></a>
      </footer>
    </div>
  )
}
