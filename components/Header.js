"use client";

import { useEffect, useState } from "react";
import Dialog from "./Dialog";
import { goToSection } from "@/lib/navigation";

const links = [
  ["home", "Home"],
  ["story", "Our Story"],
  ["experiences", "Experiences"],
  ["packages", "Tour Packages"],
  ["reviews", "Reviews"],
  ["contact", "Contact"],
];

export default function Header({ site }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const sections = links.map(([id]) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach((section) => observer.observe(section));
    const footer = document.querySelector(".site-footer");
    const footerObserver = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), { threshold: 0.08 });
    if (footer) footerObserver.observe(footer);
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
      footerObserver.disconnect();
    };
  }, []);

  function navigate(id) {
    setOpen(false);
    goToSection(id);
  }

  const navigation = (mobile = false) => (
    <nav className={mobile ? "mobile-nav" : "desktop-nav"} aria-label={mobile ? "Mobile navigation" : "Main navigation"}>
      <ul>
        {links.map(([id, label]) => (
          <li key={id}>
            <a
              href={id === "home" ? "/" : `#${id}`}
              className={active === id ? "is-active" : ""}
              aria-current={active === id ? "location" : undefined}
              onClick={(event) => { event.preventDefault(); navigate(id); }}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${hidden || open ? "is-hidden" : ""}`}>
        <a href="#home" className="brand" onClick={(event) => { event.preventDefault(); navigate("home"); }} aria-label="Bali Spiritual Journey home">
          <img src={site.logo} alt="" width="52" height="52" />
          <span>Bali Spiritual Journey</span>
        </a>
        {navigation()}
        <div className="header-actions">
          <button className="button button-primary header-enquiry" type="button" onClick={() => navigate("contact")}>Enquire</button>
          <button className="menu-toggle" type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <span /><span /><span />
          </button>
        </div>
      </header>
      {open && (
        <Dialog title="Menu" onClose={() => setOpen(false)} className="menu-dialog">
          {navigation(true)}
          <div className="mobile-menu-actions">
            <button className="button button-primary" type="button" onClick={() => navigate("contact")}>Plan your enquiry</button>
          </div>
          <div className="mobile-contact">
            <a href={site.phoneHref}>{site.phone}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </Dialog>
      )}
    </>
  );
}
