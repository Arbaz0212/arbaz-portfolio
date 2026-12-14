import { useEffect, useState } from 'react'
import { SmoothScroll } from './components/SmoothScroll'
import { Background } from './components/Background'
import { Cursor } from './components/Cursor'
import { Preloader } from './components/Preloader'
import { ScrollProgress } from './components/ScrollProgress'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { TechMarquee } from './components/TechMarquee'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Achievements } from './components/Achievements'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  const [entered, setEntered] = useState(false)
  const [introDone, setIntroDone] = useState(false)

  useEffect(() => {
    document.body.style.overflow = introDone ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [introDone])

  return (
    <SmoothScroll>
      <Background />
      <div className="relative z-10">
        <Cursor />
        {!introDone && <Preloader onEnter={() => setEntered(true)} onDone={() => setIntroDone(true)} />}

        {entered && (
          <>
            <ScrollProgress />
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
            >
              Skip to content
            </a>
            <Navbar />
            <main id="main">
              <Hero />
              <TechMarquee />
              <About />
              <Skills />
              <Experience />
              <Projects />
              <Achievements />
              <Contact />
            </main>
            <Footer />
          </>
        )}
      </div>
    </SmoothScroll>
  )
}
