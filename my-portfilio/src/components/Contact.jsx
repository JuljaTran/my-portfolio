"use client";

import { useState } from "react";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import "../styles/Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <section id="contact" className="contact-section fade-in-section">
      <div className="contact-container">
        <h2 className="contact-title">Kontakt</h2>
        <p className="contact-subtitle">
          Haben Sie ein Projekt im Kopf? Lassen Sie uns darüber sprechen!
        </p>

        <div className="contact-form-wrapper">
          <form onSubmit={handleSubmit} className="contact-form">
            <input
              type="text"
              placeholder="Ihr Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="contact-input"
              required
            />
            <input
              type="email"
              placeholder="Ihre E-Mail"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="contact-input"
              required
            />
            <textarea
              placeholder="Ihre Nachricht"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="contact-textarea"
              required
            />
            <button type="submit" className="contact-submit">
              Nachricht senden
            </button>
          </form>

          <div className="contact-socials">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link">
              <Github className="social-icon" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
              <Linkedin className="social-icon" />
            </a>
            <a href="mailto:hello@example.com" className="social-link">
              <Mail className="social-icon" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
