"use client";

import { useEffect, useId, useRef } from "react";
import { gsap, easeOut } from "@/lib/animations";

let scrollLocks = 0;
let previousOverflow = "";

function lockScroll() {
  if (scrollLocks === 0) {
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  scrollLocks += 1;
}

function unlockScroll() {
  scrollLocks = Math.max(0, scrollLocks - 1);
  if (scrollLocks === 0) document.body.style.overflow = previousOverflow;
}

export default function Dialog({ title, children, onClose, className = "" }) {
  const ref = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    lockScroll();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(dialog, { opacity: 0, transform: "scale(0.96)" }, { opacity: 1, transform: "scale(1)", duration: 0.25, ease: easeOut });
    }
    return () => {
      if (dialog.open) dialog.close();
      unlockScroll();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className={`dialog ${className}`}
      aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === ref.current) onClose(); }}
    >
      <div className="dialog-inner">
        <div className="dialog-topbar">
          <h2 id={titleId}>{title}</h2>
          <button type="button" className="button button-quiet" onClick={onClose}>Close</button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
