"use client";

import { useState } from "react";
import PackageDetails from "./PackageDetails";
import Price from "./Price";

export default function TourPackages({ packages }) {
  const [selected, setSelected] = useState(null);
  const [comparison, setComparison] = useState([]);
  const compared = packages.filter((item) => comparison.includes(item.id));

  function toggleCompare(id) {
    setComparison((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      if (current.length >= 2) return [current[1], id];
      return [...current, id];
    });
  }

  return (
    <section className="section packages-section" id="packages">
      <div className="shell">
        <div className="section-heading split-heading" data-reveal>
          <h2>Tour packages</h2>
          <p>Six multi-day journeys with real itineraries, accommodation choices and source-defined pricing. Open a package for its complete day-by-day detail.</p>
        </div>
        <div className="package-rail" data-reveal-stagger>
          {packages.map((item, index) => (
            <article className="package-card" key={item.id} onFocus={() => {
              if (document.getElementById("packages").classList.contains("packages-scroll-enhanced")) {
                window.dispatchEvent(new CustomEvent("bsj:package-focus", { detail: index }));
              }
            }}>
              <button type="button" className="package-open" onClick={() => setSelected(item)} aria-label={`View ${item.title}`}>
                <span className="package-image-viewport">
                  <span className="package-image-frame" data-package-image>
                    <img src={item.image.src} srcSet={item.image.srcSet} sizes="(max-width: 768px) 82vw, 33vw" alt={item.image.alt} width={item.image.width} height={item.image.height} loading="lazy" />
                  </span>
                </span>
                <span className="package-card-copy">
                  <strong>{item.title}</strong>
                  <span>{item.days.length} days / {item.days.length - 1} nights</span>
                  <span>From <Price pair={item.price} /></span>
                </span>
              </button>
              <div className="package-card-actions">
                <button type="button" className="text-button" onClick={() => setSelected(item)}>View package</button>
                <button type="button" className={`compare-button ${comparison.includes(item.id) ? "is-active" : ""}`} onClick={() => toggleCompare(item.id)} aria-pressed={comparison.includes(item.id)} aria-label={`Compare ${item.title}`}>
                  {comparison.includes(item.id) ? "Selected" : "Compare"}
                </button>
              </div>
            </article>
          ))}
        </div>
        {compared.length > 0 && (
          <section className="comparison-panel" aria-live="polite">
            <div className="comparison-heading">
              <h3>Package comparison</h3>
              <button type="button" className="text-button" onClick={() => setComparison([])}>Clear comparison</button>
            </div>
            {compared.length === 1 ? <p>Select one more package to compare verified details.</p> : (
              <div className="table-scroll" tabIndex={0}>
                <table>
                  <thead><tr><th>Package</th>{compared.map((item) => <th key={item.id}>{item.title}</th>)}</tr></thead>
                  <tbody>
                    <tr><th>Price</th>{compared.map((item) => <td key={item.id}><Price pair={item.price} /></td>)}</tr>
                    <tr><th>Duration</th>{compared.map((item) => <td key={item.id}>{item.days.length} days / {item.days.length - 1} nights</td>)}</tr>
                    <tr><th>Price basis</th>{compared.map((item) => <td key={item.id}>{item.priceLabel}</td>)}</tr>
                    <tr><th>Highlights</th>{compared.map((item) => <td key={item.id}>{item.highlights.length ? <ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul> : "No separate highlights list was published."}</td>)}</tr>
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </div>
      {selected && <PackageDetails package={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
