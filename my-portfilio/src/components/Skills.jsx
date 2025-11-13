"use client"

//import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Heart, Lightbulb, Users, Target } from "lucide-react"
import  SkillCard  from "./SkillCard"
import  SoftSkillCard from "./SoftSkillCard"
import "../styles/Skills.css"
import "../styles/SkillCard.css"
import "../styles/SoftSkillCard.css"


gsap.registerPlugin(ScrollTrigger)

export default function Skills() {
  const skills = [
    {
      title: "Frontend Development",
      items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML/CSS"],
    },
    {
      title: "Design",
      items: ["Figma", "Adobe XD", "Photoshop", "Illustrator", "Blender"],
    },
    {
      title: "Backend Development",
      items: ["Node.js", "Python", "PostgreSQL", "MongoDB", "REST API"],
    },
  ]
      
  const softSkills = [
      {
        icon: Heart,
        title: "Empathie",
        description: "Verstehen der Nutzerbedürfnisse und Teamdynamik",
      },
      {
        icon: Lightbulb,
        title: "Kreativität",
        description: "Innovative Lösungsansätze für komplexe Probleme",
      },
      {
        icon: Users,
        title: "Teamarbeit",
        description: "Effektive Zusammenarbeit in interdisziplinären Teams",
      },
      {
        icon: Target,
        title: "Zielorientierung",
        description: "Fokus auf Ergebnisse und kontinuierliche Verbesserung",
      },
    ];    


  return (
    <>
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <h2  className="skills-title">
          Skills
        </h2>

        <div className="skills-grid">
          {skills?.map((skill, index) => (
            <SkillCard key={index} {...skill} index={index} />
          ))}
        </div>
      </div>
    </section>
    <section className="softskills-section">
      <div className="softskills-container">
        <div className="softskills-grid">
          {softSkills.map((skill, index) => (
            <SoftSkillCard
              key={index}
              icon={skill.icon}
              title={skill.title}
              description={skill.description}
            />
          ))}
        </div>
      </div>
    </section>
    </>
  )
}
