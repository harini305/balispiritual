"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, easeOut } from "@/lib/animations";

export default function ReviewsSection({ reviews, image }) {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const root = useRef(null);
  const startX = useRef(null);
  const review = reviews[index];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % reviews.length);
      setExpanded(false);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [paused, visible, reviews.length]);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(".review-card", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.25, ease: easeOut });
  }, { dependencies: [index], scope: root });

  function select(next) {
    setPaused(true);
    setIndex((next + reviews.length) % reviews.length);
    setExpanded(false);
  }

  return (
    <section className="section reviews-section" id="reviews" ref={root} onPointerDown={() => setPaused(true)} onFocus={() => setPaused(true)}>
      <div className="reviews-photo" data-reveal>
        <img data-parallax src={image.src} srcSet={image.srcSet} sizes="(max-width: 768px) 100vw, 42vw" alt={image.alt} width={image.width} height={image.height} loading="lazy" />
      </div>
      <div className="reviews-content" data-reveal>
        <div className="reviews-heading">
          <h2>Guest reviews</h2>
          <p>Real reviews published on Tripadvisor and presented through Trustindex.</p>
        </div>
        <article
          className="review-card"
          aria-live={paused ? "polite" : "off"}
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") select(index - 1);
            if (event.key === "ArrowRight") select(index + 1);
          }}
          onPointerDown={(event) => { startX.current = event.clientX; }}
          onPointerUp={(event) => {
            if (startX.current == null) return;
            const distance = event.clientX - startX.current;
            if (Math.abs(distance) > 45) select(index + (distance < 0 ? 1 : -1));
            startX.current = null;
          }}
        >
          <h3>{review.title}</h3>
          <div className="review-author">
            {review.avatar ? <img src={review.avatar} alt={`${review.author} profile picture`} width="64" height="64" loading="lazy" /> : <span className="avatar-fallback" aria-hidden="true">{review.author.slice(0, 2)}</span>}
            <div>
              <strong>{review.author}</strong>
              <span>{review.date_exact}</span>
            </div>
          </div>
          <div className="review-rating" aria-label={`${review.rating} out of 5 stars`}>
            <span aria-hidden="true">{review.rating} / 5 stars</span>
            <span>Verified review</span>
          </div>
          <p className={expanded ? "review-body is-expanded" : "review-body"}>{review.body}</p>
          <button type="button" className="text-button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
            {expanded ? "Hide full review" : "Read full review"}
          </button>
          <div className="review-source">Posted on Tripadvisor · Verified by Trustindex</div>
        </article>
        <div className="review-controls">
          <div>
            <button type="button" className="button button-quiet" onClick={() => select(index - 1)}>Previous</button>
            <button type="button" className="button button-quiet" onClick={() => select(index + 1)}>Next</button>
          </div>
          <div className="review-pagination" aria-label="Choose review">
            {reviews.map((item, itemIndex) => (
              <button key={item.author} type="button" className={itemIndex === index ? "is-active" : ""} onClick={() => select(itemIndex)} aria-label={`Show review by ${item.author}`} aria-current={itemIndex === index ? "true" : undefined} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
