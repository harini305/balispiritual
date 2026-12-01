"use client";

import { useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, easeOut } from "@/lib/animations";
import { goToSection } from "@/lib/navigation";
import { useEnquiry } from "./EnquiryContext";
import Price from "./Price";
import Lightbox from "./Lightbox";

const categories = [
  ["water", "Water Purification"],
  ["alternative", "Alternative Healing"],
  ["priest", "High Priest Blessing"],
  ["seminar", "Seminar & Workshop"],
  ["card", "Card Reading"],
];

function textExcerpt(html, length = 260) {
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (text.length <= length) return text;
  return `${text.slice(0, length).replace(/\s+\S*$/, "")}…`;
}

export default function ServiceExplorer({ services }) {
  const [category, setCategory] = useState("water");
  const [selectedId, setSelectedId] = useState("tirta-empul-holy-water-spring-release-block-and-spiritual-healing");
  const [tab, setTab] = useState("overview");
  const [expanded, setExpanded] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const detail = useRef(null);
  const { startEnquiry } = useEnquiry();

  const visibleServices = useMemo(() => services.filter((service) => service.category === category || service.secondaryCategories.includes(category)), [services, category]);
  const selected = services.find((service) => service.id === selectedId) || visibleServices[0];

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(detail.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.25, ease: easeOut });
  }, { dependencies: [selectedId, tab] });

  function chooseCategory(value) {
    const first = services.find((service) => service.category === value || service.secondaryCategories.includes(value));
    setCategory(value);
    setSelectedId(first.id);
    setTab("overview");
    setExpanded(false);
  }

  function chooseService(id) {
    setSelectedId(id);
    setTab("overview");
    setExpanded(false);
  }

  function categoryKeys(event, index) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === "ArrowLeft") next = (index - 1 + categories.length) % categories.length;
    if (event.key === "ArrowRight") next = (index + 1) % categories.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = categories.length - 1;
    chooseCategory(categories[next][0]);
    document.getElementById(`category-${categories[next][0]}`)?.focus();
  }

  return (
    <section className="section services-section" id="experiences">
      <div className="shell">
        <div className="section-heading split-heading" data-reveal>
          <h2>Our experiences</h2>
          <p>Explore sacred water rituals, traditional healing, priest blessings, consultations and spiritual workshops. Select an experience to see its real details, rates and gallery.</p>
        </div>
        <div className="category-tabs" role="tablist" aria-label="Service categories" data-reveal-stagger>
          {categories.map(([id, label], index) => (
            <button
              id={`category-${id}`}
              key={id}
              type="button"
              role="tab"
              aria-selected={category === id}
              aria-controls="service-panel"
              tabIndex={category === id ? 0 : -1}
              className={category === id ? "is-active" : ""}
              onClick={() => chooseCategory(id)}
              onKeyDown={(event) => categoryKeys(event, index)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="service-workspace" id="service-panel" role="tabpanel" aria-labelledby={`category-${category}`}>
          <div className="service-selector" aria-label={`${categories.find(([id]) => id === category)[1]} services`}>
            {visibleServices.map((service) => (
              <button
                type="button"
                key={service.id}
                className={`service-choice ${selected.id === service.id ? "is-active" : ""}`}
                onClick={() => chooseService(service.id)}
                aria-pressed={selected.id === service.id}
              >
                <img src={service.image.src} alt="" width="104" height="82" loading="lazy" />
                <span className="service-choice-copy">
                  <strong>{service.title}</strong>
                  <span>{service.duration} · <Price pair={service.start} /></span>
                </span>
              </button>
            ))}
          </div>
          <article className="service-detail" ref={detail} aria-live="polite">
            <div className="service-detail-media">
              <img src={selected.image.src} srcSet={selected.image.srcSet} sizes="(max-width: 900px) 100vw, 48vw" alt={selected.image.alt} width={selected.image.width} height={selected.image.height} loading="lazy" />
            </div>
            <div className="service-detail-content">
              <h3>{selected.title}</h3>
              <div className="service-facts">
                <span>{selected.duration}</span>
                <strong>From <Price pair={selected.start} /></strong>
              </div>
              {selected.summary && <p>{selected.summary}</p>}
              <div className="detail-tabs" role="tablist" aria-label="Service detail sections">
                {["overview", "rates", "gallery"].map((value) => (
                  <button key={value} type="button" role="tab" aria-selected={tab === value} className={tab === value ? "is-active" : ""} onClick={() => setTab(value)}>
                    {value === "overview" ? "Overview" : value === "rates" ? "Rates & terms" : "Gallery"}
                  </button>
                ))}
              </div>
              <div className="detail-tab-panel" role="tabpanel">
                {tab === "overview" && (
                  <div className="service-overview">
                    <p>{textExcerpt(selected.content[0]?.html || selected.summary)}</p>
                    {expanded && (
                      <div className="service-full-content">
                        {selected.content.map((group, index) => (
                          <section key={`${group.title}-${index}`}>
                            <h4>{group.title}</h4>
                            <div dangerouslySetInnerHTML={{ __html: group.html }} />
                          </section>
                        ))}
                      </div>
                    )}
                    <button type="button" className="text-button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
                      {expanded ? "Close full details" : "Read full details"}
                    </button>
                  </div>
                )}
                {tab === "rates" && (
                  <div className="rates-panel">
                    {selected.rateTitle && <h4>{selected.rateTitle}</h4>}
                    {selected.rates.length > 0 ? (
                      <div className="table-scroll" tabIndex={0}>
                        <table>
                          <thead><tr><th>Group</th><th>Rate</th><th>Details</th></tr></thead>
                          <tbody>
                            {selected.rates.map((rate) => (
                              <tr key={rate.people}><td>{rate.people}</td><td><Price pair={rate} /></td><td>{rate.info}</td></tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : <p>No group-rate table was published for this service. The verified starting price is <Price pair={selected.start} />.</p>}
                    {selected.inclusions.length > 0 && (
                      <div className="terms-block">
                        <h4>Rate inclusion</h4>
                        <ul>{selected.inclusions.map((entry, index) => <li key={index}>{entry}</li>)}</ul>
                      </div>
                    )}
                    {selected.terms.length > 0 && (
                      <div className="terms-block">
                        <h4>Terms & conditions</h4>
                        <ul>
                          {selected.terms.map((term, index) => <li key={index}>{term}{term.includes("US$") && <span className="source-note"> Original currency wording conflicts with the displayed IDR source values; confirm before booking.</span>}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
                {tab === "gallery" && (
                  <div className="service-gallery">
                    <div className="gallery-grid">
                      {selected.gallery.map((image, index) => (
                        <button type="button" key={image.src} onClick={() => setLightbox(true)} aria-label={`Open ${selected.title} image ${index + 1}`}>
                          <img src={image.src} srcSet={image.srcSet} sizes="160px" alt={image.alt} width={image.width} height={image.height} loading="lazy" />
                        </button>
                      ))}
                    </div>
                    <button type="button" className="text-button" onClick={() => setLightbox(true)}>Open gallery</button>
                  </div>
                )}
              </div>
              <div className="service-actions">
                <button type="button" className="button button-primary" onClick={() => startEnquiry(selected.title)}>Enquire about this experience</button>
                <button type="button" className="button button-quiet" onClick={() => goToSection("packages")}>Explore multi-day packages</button>
              </div>
            </div>
          </article>
        </div>
      </div>
      {lightbox && <Lightbox images={selected.gallery} title={selected.title} onClose={() => setLightbox(false)} />}
    </section>
  );
}
