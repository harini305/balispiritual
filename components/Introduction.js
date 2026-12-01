"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, easeOut } from "@/lib/animations";
import { goToSection } from "@/lib/navigation";

export default function Introduction({ site, services, packages }) {
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const root = useRef(null);
  const copy = useRef(null);
  const healingImage = services.find((service) => service.id.startsWith("jro-mangku"))?.image;
  const images = [site.introImages[0], site.introImages[1], site.introImages[2], packages[0].image, healingImage, site.introImages[3]].filter(Boolean);
  const current = site.experiences[active];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % site.experiences.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused, visible, site.experiences.length]);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(copy.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.25, ease: easeOut });
  }, { dependencies: [active] });

  function select(index) {
    setPaused(true);
    setActive(index);
  }

  function onTabKeyDown(event, index) {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (["ArrowLeft", "ArrowUp"].includes(event.key)) next = (index - 1 + site.experiences.length) % site.experiences.length;
    if (["ArrowRight", "ArrowDown"].includes(event.key)) next = (index + 1) % site.experiences.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = site.experiences.length - 1;
    select(next);
    document.getElementById(`story-tab-${next}`)?.focus();
  }

  return (
    <section className="section story-section" id="story" ref={root} onPointerDown={() => setPaused(true)} onFocus={() => setPaused(true)}>
      <div className="shell story-grid">
        <div className="story-copy" data-reveal>
          <h2>Unlock the Authentic Spirit of Bali</h2>
          <p className="lead">Bali Spiritual Journey guides you to the authentic spirit of Bali island. Immerse yourself in sacred temples, serene landscapes, and ancient rituals that embody the essence of Balinese spirituality.</p>
          <p>Discover yoga, meditation, and healing practices led by experienced guides, connecting you to the profound wisdom that permeates every corner of Bali.</p>
          {expanded && (
            <div className="expanded-copy">
              <p>Imagine standing amidst the tranquil beauty of Bali, feeling the sacred energy that has drawn seekers from around the world for centuries. At Bali Spiritual Journey, we don’t just offer activities, we create deeply personal experiences that awaken your spirit and heal your soul.</p>
              <p>We don’t just provide services, we create personalized journeys. Every experience is designed with care, ensuring that you don’t just visit Bali you feel Bali, in every breath, every ritual, and every moment of stillness.</p>
              <p>We listen. We adapt. We make sure that your spiritual needs are met in ways that go beyond expectations.</p>
            </div>
          )}
          <button type="button" className="text-button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
            {expanded ? "Show less" : "Read our approach"}
          </button>
        </div>
        <div className="story-collage" data-reveal>
          <figure className="story-image story-image-main">
            <img src={site.introImages[0].src} srcSet={site.introImages[0].srcSet} sizes="(max-width: 768px) 100vw, 45vw" alt={site.introImages[0].alt} width={site.introImages[0].width} height={site.introImages[0].height} loading="lazy" />
          </figure>
          <figure className="story-image story-image-inset">
            <img src={site.introImages[2].src} srcSet={site.introImages[2].srcSet} sizes="(max-width: 768px) 55vw, 22vw" alt={site.introImages[2].alt} width={site.introImages[2].width} height={site.introImages[2].height} loading="lazy" />
          </figure>
        </div>
        <div className="experience-statements" data-reveal>
          <h3>Transformative experiences we offer</h3>
          <div className="experience-explorer">
            <div className="experience-tab-list" role="tablist" aria-label="Transformative experiences">
              {site.experiences.map((experience, index) => (
                <button
                  id={`story-tab-${index}`}
                  key={experience.title}
                  type="button"
                  role="tab"
                  aria-selected={active === index}
                  aria-controls="story-experience-panel"
                  tabIndex={active === index ? 0 : -1}
                  className={active === index ? "is-active" : ""}
                  onClick={() => select(index)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  {experience.title}
                </button>
              ))}
            </div>
            <div className="experience-stage" id="story-experience-panel" role="tabpanel" aria-labelledby={`story-tab-${active}`}>
              <div className="experience-stage-media">
                {images.map((image, index) => (
                  <img key={image.src} className={active === index ? "is-active" : ""} src={image.src} srcSet={image.srcSet} sizes="(max-width: 768px) 100vw, 48vw" alt={active === index ? current.title : ""} width={image.width} height={image.height} loading="lazy" />
                ))}
              </div>
              <div className="experience-stage-copy" ref={copy} aria-live={paused ? "polite" : "off"}>
                <h4>{current.title}</h4>
                <p>{current.text}</p>
                <button type="button" className="button button-primary" onClick={() => goToSection("experiences")}>Explore all experiences</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
