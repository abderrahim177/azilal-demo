import { LanguageProvider } from './i18n/LanguageProvider'
import { ThemeProvider } from './i18n/ThemeProvider'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Sites from './components/Sites'
import Guides from './components/Guides'
import Hotels from './components/Hotels'
import Info from './components/Info'
import Footer from './components/Footer'
import { Divider } from './components/Motif'

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-bone text-ink">
          <Nav />
          <main>
            <Hero />
            <About />
            <Divider />
            <Sites />
            <Divider />
            <Guides />
            <Hotels />
            <Info />
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  )
}
