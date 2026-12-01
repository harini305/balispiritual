"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, easeOut } from "@/lib/animations";
import Dialog from "./Dialog";
import Price from "./Price";
import Lightbox from "./Lightbox";
import { useEnquiry } from "./EnquiryContext";

export default function PackageDetails({ package: item, onClose }) {
  const [tab, setTab] = useState("overview");
  const [day, setDay] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const panel = useRef(null);
  const { startEnquiry } = useEnquiry();
  const basis = item.priceLabel.includes("per couple") ? "per couple" : "per person; source states minimum 4 people";

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(panel.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.2, ease: easeOut });
  }, { dependencies: [tab, day] });

  return (
    <>
      <Dialog title="Tour package" onClose={onClose} className="package-dialog">
        <div className="package-detail-hero">
          <img src={item.image.src} srcSet={item.image.srcSet} sizes="(max-width: 800px) 100vw, 900px" alt={item.image.alt} width={item.image.width} height={item.image.height} />
          <div>
            <p className="package-title">{item.title}</p>
            <p className="package-price"><Price pair={item.price} /></p>
            <p>{basis}</p>
          </div>
        </div>
        <div className="detail-tabs package-tabs" role="tablist" aria-label="Package details">
          {["overview", "itinerary", "stay", "gallery"].map((value) => (
            <button key={value} type="button" role="tab" aria-selected={tab === value} className={tab === value ? "is-active" : ""} onClick={() => setTab(value)}>
              {value === "overview" ? "Overview" : value === "itinerary" ? "Day-by-day itinerary" : value === "stay" ? "Stay, inclusions & terms" : "Gallery"}
            </button>
          ))}
        </div>
        <div className="package-tab-content" role="tabpanel" ref={panel}>
          {tab === "overview" && (
            <div className="package-overview">
              <p className="lead">{item.description}</p>
              {item.highlights.length > 0 && (
                <section>
                  <h3>Highlights</h3>
                  <ol className="highlight-list">
                    {item.highlights.map((highlight, index) => <li key={index}>{highlight}</li>)}
                  </ol>
                </section>
              )}
              <p className="source-price">Original price wording: {item.priceLabel}</p>
            </div>
          )}
          {tab === "itinerary" && (
            <div className="itinerary">
              <div className="day-selector" role="tablist" aria-label="Itinerary days">
                {item.days.map((entry, index) => (
                  <button key={entry.label} type="button" role="tab" aria-selected={day === index} className={day === index ? "is-active" : ""} onClick={() => setDay(index)}>
                    {entry.label}
                  </button>
                ))}
              </div>
              <section className="day-panel" role="tabpanel" aria-live="polite">
                <h3>{item.days[day].label}</h3>
                <ul>
                  {item.days[day].items.map((entry, index) => <li key={index}>{entry}</li>)}
                </ul>
              </section>
            </div>
          )}
          {tab === "stay" && (
            <div className="stay-details">
              <section>
                <h3>Please choose the villa</h3>
                <ul>{item.villas.map((villa) => <li key={villa}>{villa}</li>)}</ul>
                {item.villaNote && <p>{item.villaNote}</p>}
              </section>
              <div className="package-accordions">
                <details open>
                  <summary>Inclusions</summary>
                  <ul>{item.inclusions.map((entry, index) => <li key={index}>{entry}</li>)}</ul>
                </details>
                {item.exclusions.length > 0 && (
                  <details>
                    <summary>Not included</summary>
                    <ul>{item.exclusions.map((entry, index) => <li key={index}>{entry}</li>)}</ul>
                  </details>
                )}
                <details>
                  <summary>Terms and conditions</summary>
                  <ul>{item.terms.map((entry, index) => <li key={index}>{entry}</li>)}</ul>
                </details>
              </div>
            </div>
          )}
          {tab === "gallery" && (
            <div className="gallery-grid package-gallery">
              {item.gallery.map((image, index) => (
                <button type="button" key={image.src} onClick={() => setLightbox(true)} aria-label={`Open package image ${index + 1}`}>
                  <img src={image.src} srcSet={image.srcSet} sizes="220px" alt={image.alt} width={image.width} height={image.height} loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="package-detail-actions">
          <button type="button" className="button button-primary" onClick={() => { onClose(); startEnquiry(item.title); }}>Enquire about this package</button>
          <button type="button" className="button button-quiet" onClick={onClose}>Back to packages</button>
        </div>
      </Dialog>
      {lightbox && <Lightbox images={item.gallery} title={item.title} onClose={() => setLightbox(false)} />}
    </>
  );
}
