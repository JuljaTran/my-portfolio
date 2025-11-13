"use client"
import { ExternalLink } from "lucide-react"
import "../styles/CurrentProjects.css"

export default function CurrentProjects() {
  const currentProjects = [
    {
      title: "E-Commerce Platform",
      description: "Eine moderne E-Commerce-Lösung mit Next.js und Stripe Integration",
      tags: ["Next.js", "TypeScript", "Stripe", "Tailwind"],
      status: "In Entwicklung",
    },
    {
      title: "Portfolio CMS",
      description: "Headless CMS für kreative Portfolios mit Live-Preview",
      tags: ["React", "Node.js", "MongoDB", "GraphQL"],
      status: "Beta",
    },
  ]

  return (
    <section className="current-projects-section">
      <div className="current-projects-container">
        <h2 className="current-projects-title">Aktuelle Projekte</h2>
        <p className="current-projects-subtitle">An diesen Projekten arbeite ich momentan</p>

        <div className="current-projects-grid">
          {currentProjects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-header">
                <div>
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-status">{project.status}</span>
                </div>
                <a href="#" className="project-link" aria-label="Projekt öffnen">
                  <ExternalLink className="project-icon" />
                </a>
              </div>

              <p className="project-description">{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag, i) => (
                  <span key={i} className="project-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
