"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Star } from "lucide-react"
import "../styles/SkillCard.css"

gsap.registerPlugin(ScrollTrigger)

export default function SkillCard({ title, items, index }) {
  const cardRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    if (cardRef.current) {
      gsap.from(cardRef.current, {
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
        },
        opacity: 0,
        y: 50,
        duration: 0.8,
        delay: index * 0.1,
        ease: "power3.out",
      })
    }
  }, [index])

  return (
    <div
      ref={cardRef}
      className={`skill-card ${isHovered ? "hovered" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="card-header">
        <div className="star-wrapper">
          <Star className="star-icon" />
        </div>
        <h3 className="card-title">{title}</h3>
      </div>
      <div className="card-content">
        <ul>
          {items?.map((item, i) => (
            <li key={i} className="text-sm text-muted-foreground text-center">
                {item}
            </li>
            ))}
        </ul>
      </div>
    </div>
  )
}
