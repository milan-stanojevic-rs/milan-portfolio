import { useRef } from 'react'
import { ProjectVisual } from '../ui/ProjectVisual'
import { useHeroMotion } from '../../hooks/useHeroMotion'

function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  useHeroMotion(heroRef)

  return (
    <section ref={heroRef} id="top" aria-labelledby="hero-heading" className="hero-editorial bg-canvas text-ink">
      <div className="hero-shell">
        <div data-hero-identity className="hero-identity">
          <p className="hero-location">Belgrade, Serbia</p>
          <p className="hero-role">Full-Stack &amp; AI Product Engineer</p>
        </div>

        <p data-hero-name className="hero-name">Milan <span>Stanojević</span></p>

        <h1 id="hero-heading" className="hero-headline">
          <span data-hero-line className="hero-line">I build modern </span>
          <span data-hero-line className="hero-line">web applications </span>
          <span data-hero-line className="hero-line hero-line-considered text-balance">thoughtfully designed, built to perform.</span>
        </h1>

        <div className="hero-bottom">
          <div className="hero-intro">
            <p data-hero-detail className="hero-description">
              Full-Stack &amp; AI Product Engineer with 4+ years of experience
              shipping customer-facing products end to end, including LLM-powered
              workflows and Anthropic API integrations.
            </p>
            <div data-hero-detail className="hero-actions">
              <a href="#work" className="editorial-link">
                View selected work <span aria-hidden="true" className="motion-arrow arrow-down">↓</span>
              </a>
              <a href="https://github.com/milan-stanojevic-rs" target="_blank" rel="noopener noreferrer" className="editorial-link">
                GitHub <span aria-hidden="true" className="motion-arrow arrow-diagonal">↗</span>
              </a>
            </div>
            <p data-hero-detail className="hero-availability">
              <span aria-hidden="true" className="hero-status-dot" />
              Open to Full-Stack &amp; AI Product Engineering opportunities
            </p>
          </div>

          <div data-hero-detail className="hero-project-wrap">
            <figure data-hero-drift className="hero-project">
              <div className="hero-project-image">
                <ProjectVisual src="/projects/recept-studio/results.png" width={1200} height={627}
                  alt="Recept Studio showing three finished Instagram posts for the GymBeam Hrvatska demo" priority />
              </div>
              <figcaption className="hero-project-caption">
                <div>
                  <p className="hero-project-label">Featured project</p>
                  <p className="hero-project-title">Recept Studio <span>AI Product</span></p>
                </div>
                <p className="hero-project-tech">Next.js · React 19 · TypeScript · Anthropic API</p>
              </figcaption>
            </figure>
          </div>
        </div>

        <p data-hero-detail className="hero-toolkit">TypeScript · React · Node.js · .NET · AI &amp; LLM Workflows</p>
      </div>
    </section>
  )
}

export default Hero