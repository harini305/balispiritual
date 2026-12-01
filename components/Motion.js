"use client";

import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, easeOut } from "@/lib/animations";

export default function Motion() {
  useGSAP(() => {
    let horizontalTrigger = null;
    let refreshTimer = null;
    const media = gsap.matchMedia();

    const focusPackage = (event) => {
      if (!horizontalTrigger) return;
      const cards = document.querySelectorAll(".package-card");
      const progress = cards.length > 1 ? event.detail / (cards.length - 1) : 0;
      const top = horizontalTrigger.start + (horizontalTrigger.end - horizontalTrigger.start) * progress;
      window.scrollTo({ top, behavior: "auto" });
    };
    window.addEventListener("bsj:package-focus", focusPackage);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray("[data-reveal]").forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        gsap.from(element, {
          opacity: 0,
          y: 24,
          duration: 0.85,
          ease: easeOut,
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });
      gsap.utils.toArray("[data-reveal-stagger]").forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        gsap.from(element.children, {
          opacity: 0,
          y: 18,
          duration: 0.55,
          stagger: 0.06,
          ease: easeOut,
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });
      gsap.utils.toArray("[data-package-image]").forEach((frame, index) => {
        gsap.fromTo(frame, { clipPath: "inset(0 0 100% 0)" }, {
          clipPath: "inset(0 0 0% 0)",
          duration: 0.9,
          delay: (index % 4) * 0.06,
          ease: easeOut,
          scrollTrigger: { trigger: frame, start: "top 92%", once: true },
        });
        gsap.fromTo(frame, { yPercent: -3 }, {
          yPercent: 3,
          ease: "none",
          scrollTrigger: { trigger: frame.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
      });
      gsap.utils.toArray("[data-parallax]").forEach((element) => {
        gsap.fromTo(element, { yPercent: -4 }, {
          yPercent: 4,
          ease: "none",
          scrollTrigger: { trigger: element.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
      });
    });

    media.add("(min-width: 1200px) and (min-height: 700px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const section = document.querySelector("#packages");
      const track = section.querySelector(".package-rail");
      const available = section.querySelector(".shell");
      const overflow = () => Math.max(0, track.scrollWidth - available.clientWidth);
      if (overflow() <= 0) return;
      section.classList.add("packages-scroll-enhanced");
      const tween = gsap.to(track, {
        x: () => -overflow(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: () => `top top+=${document.querySelector(".site-header")?.offsetHeight || 0}`,
          end: () => `+=${overflow()}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      horizontalTrigger = tween.scrollTrigger;
      return () => {
        horizontalTrigger = null;
        section.classList.remove("packages-scroll-enhanced");
        gsap.set(track, { clearProps: "transform" });
      };
    });

    const refresh = () => ScrollTrigger.refresh();
    const packageSection = document.querySelector("#packages");
    const resizeObserver = new ResizeObserver(() => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(refresh, 150);
    });
    resizeObserver.observe(packageSection);

    const failsafe = window.setTimeout(() => {
      gsap.utils.toArray("[data-reveal]").forEach((element) => {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) gsap.set(element, { opacity: 1, y: 0 });
      });
      gsap.utils.toArray("[data-package-image]").forEach((frame) => {
        const rect = frame.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) gsap.set(frame, { clipPath: "inset(0 0 0% 0)" });
      });
    }, 2000);
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh, { once: true });
    return () => {
      window.clearTimeout(failsafe);
      window.clearTimeout(refreshTimer);
      window.removeEventListener("load", refresh);
      window.removeEventListener("bsj:package-focus", focusPackage);
      resizeObserver.disconnect();
      media.revert();
    };
  }, []);
  return null;
}
