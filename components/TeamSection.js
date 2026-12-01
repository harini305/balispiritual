"use client";

import { useState } from "react";

export default function TeamSection({ team }) {
  const [selected, setSelected] = useState(0);
  const person = team[selected];

  return (
    <section className="section team-section" id="about">
      <div className="shell team-grid">
        <div className="team-list" data-reveal>
          <h2>Meet our team</h2>
          <p>Get to know the people presented by Bali Spiritual Journey.</p>
          <div role="tablist" aria-label="Team profiles">
            {team.map((member, index) => (
              <button key={member.name} type="button" role="tab" aria-selected={selected === index} className={selected === index ? "is-active" : ""} onClick={() => setSelected(index)}>
                <span>{member.name}</span>
                <span>{member.role}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="team-profile" role="tabpanel" aria-live="polite" data-reveal>
          {person.image ? (
            <img src={person.image.src} srcSet={person.image.srcSet} sizes="(max-width: 768px) 70vw, 32vw" alt={person.image.alt} width={person.image.width} height={person.image.height} loading="lazy" />
          ) : (
            <div className="team-portrait-pending" role="img" aria-label="Reza portrait not available">
              <span>Reza</span>
              <small>Portrait to be supplied</small>
            </div>
          )}
          <div className="team-profile-caption">
            <strong>{person.name}</strong>
            <span>{person.role}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
