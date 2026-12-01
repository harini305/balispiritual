import { gsap, ScrollTrigger, easeInOut } from "@/lib/animations";

let navigationTween;

export function goToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  ScrollTrigger.refresh();
  const header = document.querySelector(".site-header");
  const offset = id === "home" || id === "contact" ? 0 : header?.offsetHeight || 0;
  const top = id === "contact"
    ? document.documentElement.scrollHeight - window.innerHeight
    : target.getBoundingClientRect().top + window.scrollY - offset;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  navigationTween?.kill();
  if (reduced) {
    gsap.set(window, { scrollTo: top });
  } else {
    navigationTween = gsap.to(window, {
      scrollTo: { y: top, autoKill: false },
      duration: Math.min(1.15, 0.45 + Math.abs(top - window.scrollY) / 10000),
      ease: easeInOut,
    });
  }
  window.history.replaceState(null, "", id === "home" ? "/" : `#${id}`);
}
