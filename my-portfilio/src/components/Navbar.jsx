"use client";

import { useState } from "react";
import "../styles/Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false); // schließt Mobile-Menü
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <button
          className="navbar-toggle"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>

        <ul className={`navbar-links ${isOpen ? "open" : ""}`}>
          {["home", "about", "projects", "contact"].map((section) => (
            <li key={section} onClick={() => handleScroll(section)}>
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
