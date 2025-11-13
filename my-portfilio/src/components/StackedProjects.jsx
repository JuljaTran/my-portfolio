"use client"

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import "../styles/StackedProjects.css";

gsap.registerPlugin(ScrollTrigger);

export default function StackedProjects() {
  const projects = [
        { id: 1, title: 'Projekt Alpha', description: 'Beschreibung für Projekt Alpha', image: 'https://via.placeholder.com/300x200?text=Projekt+Alpha' },
        { id: 2, title: 'Projekt Beta', description: 'Beschreibung für Projekt Beta', image: 'https://via.placeholder.com/300x200?text=Projekt+Beta' },
        { id: 3, title: 'Projekt Gamma', description: 'Beschreibung für Projekt Gamma', image: 'https://via.placeholder.com/300x200?text=Projekt+Gamma' },
    ]
  /*  
    useEffect(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: '.cards-wrapper',
          start: 'top center',
          end: () => `+= cards.length * 100% + "%`,
          scrub: true,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      gsap.utils.toArray(".card").forEach((card, index) => {
        if (index !== 0) {
          gsap.set(card, {yPercent: 100});
        }
      });

      gsap.utils.toArray(".card").forEach((card, index) => {
        if (index < projects.length - 1) {
          timeline.to(card, {scale: 0.9, borderRadius: "10px"});
          timeline.to(
            `.card:nth-child(${index + 2})`,
            {yPercent:0},
            "<"
          );
        }
      });
});
*/
return (
    <section className="stacked-section">
      <div className="cards-wrapper">
        {projects.map((card, index) => (
          <div key={index} className="card">
            <h3>{card.title}</h3>
            <p>{card.content}</p>
          </div>
        ))}
      </div>
    </section>
  );
}