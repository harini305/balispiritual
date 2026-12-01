"use client";

import { useEffect, useRef } from "react";
import { goToSection } from "@/lib/navigation";

const links = [["story", "Our Story"], ["experiences", "Experiences"], ["packages", "Tour Packages"], ["reviews", "Reviews"], ["contact", "Contact"]];

export default function Footer({ site }) {
  const ref = useRef(null);

  useEffect(() => {
    const update = () => document.documentElement.style.setProperty("--footer-h", `${ref.current.offsetHeight}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <footer className="site-footer" ref={ref}>
      <div className="shell footer-main">
        <a href="#home" className="footer-brand" onClick={(event) => { event.preventDefault(); goToSection("home"); }}>
          <img src={site.logo} alt="Bali Spiritual Journey" width="48" height="48" />
          <span>Bali Spiritual Journey</span>
        </a>
        <nav aria-label="Footer navigation">
          <ul>
            {links.map(([id, label]) => <li key={id}><a href={`#${id}`} onClick={(event) => { event.preventDefault(); goToSection(id); }}>{label}</a></li>)}
          </ul>
        </nav>
        <div className="footer-contact">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
        </div>
      </div>
      <div className="shell footer-base">
        <span>Copyright © {new Date().getFullYear()} Bali Spiritual Journey</span>
        <a href={site.phoneHref}>{site.phone}</a>
      </div>
    </footer>
  );
}
