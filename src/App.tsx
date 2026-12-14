import { MotionConfig } from 'framer-motion'
import { useCallback, useState } from 'react'
import { AboutSection } from './components/AboutSection'
import {
  CalculatorSection,
  type CalculatorSelection,
} from './components/CalculatorSection'
import {
  ContactFooterSection,
  type PrefillContext,
} from './components/ContactFooterSection'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { PortfolioSection } from './components/PortfolioSection'
import { ProcessSection } from './components/ProcessSection'
import { ProjectModal } from './components/ProjectModal'
import type { ProjectItem } from './data/monolithData'

function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [formPrefill, setFormPrefill] = useState<PrefillContext | null>(null)
  const [leadArea, setLeadArea] = useState('')
  const [leadSubmitted, setLeadSubmitted] = useState(false)

  const scrollToContact = useCallback(() => {
    const contactEl = document.getElementById('contact')
    contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const handleRequestExactQuote = useCallback(
    (selection: CalculatorSelection) => {
      setFormPrefill({ id: Date.now(), area: selection.area, quote: selection })
      setLeadArea(String(selection.area))
      setLeadSubmitted(false)
      scrollToContact()
    },
    [scrollToContact]
  )

  const handleDiscussProject = useCallback(
    (project: ProjectItem) => {
      setSelectedProject(null)
      setFormPrefill({
        id: Date.now(),
        area: project.area,
        note: `Ориентир из портфолио: ${project.title} (${project.category}, ${project.area} м²)`,
      })
      setLeadArea(String(project.area))
      setLeadSubmitted(false)
      window.setTimeout(() => {
        scrollToContact()
      }, 120)
    },
    [scrollToContact]
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
        <Header onContactClick={scrollToContact} />

        <main>
          <Hero onDiscussClick={scrollToContact} />
          <AboutSection />
          <PortfolioSection onSelectProject={setSelectedProject} />
          <CalculatorSection onRequestExactQuote={handleRequestExactQuote} />
          <ProcessSection />
          <ContactFooterSection
            prefill={formPrefill}
            area={leadArea}
            onAreaChange={setLeadArea}
            onClearPrefill={() => setFormPrefill(null)}
            submitted={leadSubmitted}
            onSubmittedChange={setLeadSubmitted}
          />
        </main>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onDiscussProject={handleDiscussProject}
        />
      </div>
    </MotionConfig>
  )
}

export default App
