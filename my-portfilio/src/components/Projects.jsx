import StackedProjects from "./StackedProjects";
import CurrentProjects from "./CurrentProjects";
import '../styles/Projects.css';

export default function Projects() {
    return (
        <>
        <section id="projects" className="projects-section">
            <div className="projects-container">
                    
                <div className="project-grid">
                    <CurrentProjects />
                </div>
                <p className="projects-subtitle">
                    Eine Auswahl meiner bisherigen Arbeiten und kreativen Umsetzungen
                </p>
                <div className="stacked-wrapper-container">
                <StackedProjects />
                </div>
            </div>
        </section>
    </>
  );
}