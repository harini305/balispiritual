"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, easeOut } from "@/lib/animations";
import Dialog from "./Dialog";

export default function Lightbox({ images, initialIndex = 0, onClose, title = "Gallery" }) {
  const [index, setIndex] = useState(initialIndex);
  const [startX, setStartX] = useState(null);
  const imageRef = useRef(null);
  const current = images[index];
  const previous = () => setIndex((index - 1 + images.length) % images.length);
  const next = () => setIndex((index + 1) % images.length);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(imageRef.current, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: easeOut });
  }, { dependencies: [index] });

  return (
    <Dialog title={title} onClose={onClose} className="lightbox-dialog">
      <div
        className="lightbox-stage"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") previous();
          if (event.key === "ArrowRight") next();
        }}
        onPointerDown={(event) => setStartX(event.clientX)}
        onPointerUp={(event) => {
          if (startX == null) return;
          const distance = event.clientX - startX;
          if (Math.abs(distance) > 45) distance > 0 ? previous() : next();
          setStartX(null);
        }}
      >
        <img ref={imageRef} src={current.src} alt={current.alt} width={current.width} height={current.height} />
      </div>
      <div className="lightbox-controls">
        <button type="button" className="button button-quiet" onClick={previous}>Previous</button>
        <span>{index + 1} of {images.length}</span>
        <button type="button" className="button button-quiet" onClick={next}>Next</button>
      </div>
      <div className="lightbox-thumbnails" aria-label="Choose gallery image">
        {images.map((image, imageIndex) => (
          <button key={image.src} type="button" className={imageIndex === index ? "is-active" : ""} onClick={() => setIndex(imageIndex)} aria-label={`Show image ${imageIndex + 1}`} aria-pressed={imageIndex === index}>
            <img src={image.src} alt="" width="80" height="60" />
          </button>
        ))}
      </div>
    </Dialog>
  );
}
