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
      <footer className="border-t border-border-subtle/70 py-8">
        <p className="mx-auto max-w-4xl px-6 text-sm text-muted">
          Built with React, Flask, and Tailwind CSS.
        </p>
      </footer>
    </div>
  )
}

export default App
