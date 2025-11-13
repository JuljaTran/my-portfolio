"use client";

import "../styles/SoftSkillCard.css";

export default function SoftSkillCard({ icon: Icon, title, description }) {

  return (
    <div className="softskill-card">
      <div className="softskill-icon-wrapper">
        <Icon className="softskill-icon" />
      </div>
      <h3 className="softskill-name">{title}</h3>
      <p className="softskill-desc">{description}</p>
    </div>
  );
}
