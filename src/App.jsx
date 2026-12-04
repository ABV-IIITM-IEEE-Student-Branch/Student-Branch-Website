import Affiliations from './components/Affiliations'
import FeaturedEvent from './components/FeaturedEvent'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Join from './components/Join'
import Projects from './components/Projects'
import Roadmap from './components/Roadmap'
import Societies from './components/Societies'

export default function App() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <Roadmap />
        <FeaturedEvent />
        <Societies />
        <Projects />
        <Affiliations />
        <Join />
      </main>
      <Footer />
    </div>
  )
}
