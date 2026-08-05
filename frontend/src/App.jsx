import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'

function App() {
  return (
    <div id="top" className="min-h-screen bg-ink">
      <Navbar />
      <main className="mx-auto max-w-4xl px-6">
        <Hero />
        <Projects />
        <Experience />
        <Education />
        <Skills />
      </main>
    </div>
  )
}

export default App
