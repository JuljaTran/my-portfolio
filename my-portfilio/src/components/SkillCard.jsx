"use client"

import { Star } from "lucide-react"
import "../styles/SkillCard.css"

export default function SkillCard({ title, items }) {

  return (
    <div className="skill-card">
        <div className="star-wrapper">
          <Star className="star-icon" />
        </div>
        <h3 className="card-title">{title}</h3>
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
