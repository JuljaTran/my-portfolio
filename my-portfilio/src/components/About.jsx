"use client"

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import "../styles/About.css"

gsap.registerPlugin(ScrollTrigger)

export default function About() {

  return (
    <section id="about"  className="about-section">
      <div className="about-container">
        <div className="about-grid">
          <div className="about-image">
            <img
              src="/assets/images/JTKT_smile_0c.jpg"
              alt="Julia Thien Kim Tran"
              className="about-img"
            />
          </div>

          <div className="about-text">
            <h2 className="about-title">
              Hey ich bin <span className="text-gradient-orange">julia</span>
            </h2>
            <p>
              Text
            </p>
            
          </div>
        </div>
      </div>
    </section>
  )
}
