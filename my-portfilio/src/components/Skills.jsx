"use client"

//import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import  SkillCard  from "./SkillCard"
import "../styles/Skills.css"

gsap.registerPlugin(ScrollTrigger)

export default function Skills() {
 /* const sectionRef = useRef(null)
  const titleRef = useRef(null)

  useEffect(() => {
    if (titleRef.current) {
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
      })
    }
  }, [])
*/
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
      title: "Kommunikation",
      description: "Ich liebe klare und effektive Kommunikation",
    },
    {
      title: "Teamarbeit",
      description: "Ich liebe es, in Teams zu arbeiten und Ideen auszutauschen",
    },
    {
      title: "Kreativität",
      description: "Ich liebe es, kreative Lösungen zu finden",
    },
  ]

  return (
    <section id="skills" /*ref={sectionRef}*/ className="skills-section">
      <div className="skills-container">
        <h2 /*ref={titleRef}*/  className="skills-title">
          Skills
        </h2>

        <div className="skills-grid">
          {skills?.map((skill, index) => (
            <SkillCard key={index} {...skill} index={index} />
          ))}
        </div>

      </div>
    </section>
  )
}
