"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, easeOut } from "@/lib/animations";
import { goToSection } from "@/lib/navigation";

export default function Hero({ site }) {
  const images = [site.hero, site.introImages[0], site.introImages[1]];
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const root = useRef(null);
  const startX = useRef(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timeline = gsap.timeline({ defaults: { ease: easeOut } });
    timeline
      .fromTo(".hero-media-frame", { scale: 1.03 }, { scale: 1, duration: 1.1 }, 0)
      .from("[data-hero]", { opacity: 0, y: 24, duration: 0.85, stagger: 0.08 }, 0.15);
  }, { scope: root });

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % images.length), 6500);
    return () => window.clearInterval(timer);
  }, [paused, visible, images.length]);

  function select(index) {
    setPaused(true);
    setActive((index + images.length) % images.length);
  }

  return (
    <section
      className="hero"
      id="home"
      ref={root}
      aria-label="Bali Spiritual Journey introduction"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") select(active - 1);
        if (event.key === "ArrowRight") select(active + 1);
      }}
      onPointerDown={(event) => { startX.current = event.clientX; }}
      onPointerUp={(event) => {
        if (startX.current == null) return;
        const distance = event.clientX - startX.current;
        if (Math.abs(distance) > 45) select(active + (distance < 0 ? 1 : -1));
        startX.current = null;
      }}
    >
      <div className="hero-media-frame" aria-hidden="true">
        {images.map((image, index) => (
          <div className={`hero-slide ${index === active ? "is-active" : ""}`} key={image.src}>
            <img
              src={image.src}
              srcSet={image.srcSet}
              sizes="100vw"
              alt=""
              width={image.width}
              height={image.height}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
            />
          </div>
        ))}
      </div>
      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-content shell">
        <h1 data-hero>Uncover the Authentic<br />Spirit of the Island</h1>
        <p className="hero-lead" data-hero>Are You Ready to Experience the Spiritual Transformation You’ve Been Searching For?</p>
        <div className="hero-actions" data-hero>
          <button type="button" className="button button-primary" onClick={() => goToSection("experiences")}>Explore experiences</button>
          <button type="button" className="button button-outline-light" onClick={() => goToSection("packages")}>Explore tour packages</button>
        </div>
      </div>
      <div className="hero-controls shell" data-hero>
        <div className="hero-arrows">
          <button type="button" onClick={() => select(active - 1)} aria-label="Previous hero image">Previous</button>
          <button type="button" onClick={() => select(active + 1)} aria-label="Next hero image">Next</button>
        </div>
        <div className="hero-pagination" aria-label="Choose hero image">
          {images.map((image, index) => (
            <button key={image.src} type="button" className={index === active ? "is-active" : ""} onClick={() => select(index)} aria-label={`Show hero image ${index + 1}`} aria-current={index === active ? "true" : undefined} />
          ))}
        </div>
      </div>
    </section>
  );
}
