import { useRef } from 'react'
import { ProjectVisual } from '../ui/ProjectVisual'
import { projects } from '../../data/projects'
import { useSelectedWorkMotion } from '../../hooks/useSelectedWorkMotion'

// A deliberately short first read; full technical detail lives in projects.ts.
const summaries = [
  { description: 'From a launch brief to a reviewed release plan. StudioOps Copilot turns unstructured briefs into validated tasks, runs deterministic readiness checks with explicit approval gates, and streams Copilot recommendations over SSE.', stack: 'TypeScript · React 19 · Fastify · PostgreSQL · Prisma · Anthropic SDK · Docker · Railway', highlights: ['Deterministic readiness checks with explicit approval gates before extracted work becomes a title.', 'Copilot recommendations stream over SSE, with live Claude and a deterministic DEMO mode.', '73 automated unit and PostgreSQL integration tests run in GitHub Actions CI.'] },
  { description: 'Personal finance, with context. Track transactions, budgets and savings goals, then ask the Claude AI assistant questions and get insights streamed from your own financial data.', stack: 'React · TypeScript · Fastify · PostgreSQL · Claude AI', highlights: ['AI assistant powered by Claude, with personalized insights based on your transactions, budgets and goals.', 'Real-time AI responses via Server-Sent Events.', 'Shared Zod schemas and types across a Turborepo monorepo.'] },
  { description: 'From a short brand brief to three finished Instagram posts. Recept Studio analyzes the brand, plans the content, then produces a carousel, an image and a reel, with Anthropic and image/video API integrations.', stack: 'Next.js · React 19 · TypeScript · PostgreSQL · Anthropic API · Image/Video APIs', highlights: ['Each pipeline phase is persisted, so workflows can resume from any stage.', 'Demo for GymBeam Hrvatska: product facts are extracted from structured page data and validated in code.'] },
  { description: 'An enterprise-style HR workspace built around reusable interfaces, responsive workflows and accessible employee experiences.', stack: 'React · TypeScript · SCSS · Vitest · Playwright', highlights: ['Feature-based architecture with reusable UI components.', 'Unit, integration and end-to-end coverage with GitHub Actions CI.'] },
  { description: 'Employee records and browser-native screen recording in one full-stack application.', stack: 'React · TypeScript · Express 5 · SQLite · Zod', highlights: ['Runtime validation from API requests to database rows.', 'Native screen capture and recording with lifecycle cleanup.'] },
] as const

function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null)
  useSelectedWorkMotion(sectionRef)
  return (
    <section ref={sectionRef} id="work" aria-labelledby="work-heading" className="selected-work scroll-mt-20 bg-canvas text-ink">
      <div className="work-shell">
        <header className="work-intro">
          <h2 id="work-heading" className="work-heading"><span data-work-heading>Selected</span><span data-work-heading>Work</span></h2>
          <p className="work-intro-note">Projects where I build AI-powered products, full-stack architecture and thoughtful interfaces.</p>
        </header>
        {projects.map((project, index) => (
          <article key={project.id} data-work-project className={`work-project work-project-${project.id}`} aria-labelledby={`project-${project.id}`}>
            <header className="work-project-heading">
              <p className="work-number">{project.number}</p>
              <h3 id={`project-${project.id}`} data-work-title>{project.name}</h3>
              <p className="work-subtitle">{project.subtitle}</p>
            </header>
            <div className="work-images">
              {project.images.map((image, imageIndex) => (
                <div key={image.src} data-work-visual data-work-drift={imageIndex ? '-56' : '-24'} className={`work-visual work-image-${imageIndex + 1}`}>
                  <ProjectVisual src={image.src} alt={image.alt} width={image.width} height={image.height} phone={project.id === 'peopleops' && imageIndex === 1} />
                </div>
              ))}
            </div>
            <div data-work-copy className="work-copy">
              <div className="work-summary">
                <p className="work-description">{summaries[index].description}</p>
                <p className="work-stack">{summaries[index].stack}</p>
                <div className="work-links">
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="editorial-link">
                      {link.label} <span aria-hidden="true" className="motion-arrow arrow-diagonal">↗</span>
                    </a>
                  ))}
                </div>
              </div>
              <ul className="work-highlights">
                {summaries[index].highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </div>
          </article>
        ))}
        <div className="work-exit" aria-hidden="true" />
      </div>
    </section>
  )
}

export default SelectedWork
