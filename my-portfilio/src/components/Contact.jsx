"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Mail, Linkedin } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (sectionRef.current) {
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

      gsap.from(contentRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        delay: 0.2,
        ease: "power3.out",
      })
    }
  }, [])

  return (
    <section id="contact" ref={sectionRef} className="relative py-20 px-6 min-h-[80vh] flex items-center">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 ref={titleRef} className="font-heading text-5xl md:text-7xl font-bold mb-8">
          Sag Hallo!
        </h2>

        <div ref={contentRef} className="space-y-8">
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Erzählen Sie mir von Ihrem Projekt, lassen Sie uns gemeinsam etwas Großartiges schaffen.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <a
              href="tel:+491234567890"
              className="px-8 py-3 bg-secondary rounded-full text-sm font-medium hover:bg-secondary/80 transition-colors"
            >
              Telefonnummer
            </a>
            <a
              href="mailto:hello@julia.com"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              Email
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-secondary rounded-full text-sm font-medium hover:bg-secondary/80 transition-colors flex items-center gap-2"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          </div>

          <div className="pt-12 flex justify-center gap-8">
            <div className="w-20 h-20 rounded-full border-4 border-primary/20 flex items-center justify-center">
              <span className="text-3xl">👋</span>
            </div>
            <div className="w-20 h-20 rounded-full border-4 border-accent/20 flex items-center justify-center">
              <span className="text-3xl">😊</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
