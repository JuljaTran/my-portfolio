"use client"
import { ChevronDown } from "lucide-react"
import "../styles/Hero.css"

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-inner">
        <h1 className="hero-title">PORTFOLIO</h1>
        <p className="hero-subtitle">Julia Thien Kim Tran</p>
      </div>
      <div className="hero-arrow">
        <ChevronDown className="arrow-icon" />
      </div>
    </section>
  );
}