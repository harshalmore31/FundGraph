import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function initHomeMotion(scope: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.registerPlugin(ScrollTrigger);

  const ctx = gsap.context(() => {
    const header = scope.querySelector(".site-header");
    if (header) {
      ScrollTrigger.create({
        start: 40,
        onEnter: () => header.classList.add("scrolled"),
        onLeaveBack: () => header.classList.remove("scrolled")
      });
    }

    gsap.from(".hero-copy > *", { y: 28, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out" });
    gsap.from(".hero-panel", { y: 34, opacity: 0, duration: 1, delay: 0.3, ease: "power3.out" });
    gsap.from(".market-grid div", {
      opacity: 0, scale: 0.3, duration: 0.5, delay: 0.55, ease: "power2.out",
      stagger: { amount: 1.1, from: "random" }
    });

    const countUp = (target: Element, duration: number, delay: number, trigger?: Element | null) => {
      const final = parseFloat((target.textContent ?? "0").replace(/,/g, ""));
      const state = { v: 0 };
      const vars: gsap.TweenVars = {
        v: final, duration, delay, ease: "power2.out",
        onUpdate: () => { target.textContent = Math.round(state.v).toLocaleString("en-US"); }
      };
      if (trigger) vars.scrollTrigger = { trigger, start: "top 85%" };
      gsap.to(state, vars);
    };

    scope.querySelectorAll(".legend-v").forEach(v => countUp(v, 1.6, 0.5));
    const stats = scope.querySelector(".app-stats");
    scope.querySelectorAll(".stat-v").forEach(v => countUp(v, 1, 0.2, stats));

    const reveal = (selector: string, vars?: gsap.TweenVars) => {
      gsap.utils.toArray<Element>(selector, scope).forEach(target => {
        gsap.from(target, {
          y: 36, opacity: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: target, start: "top 86%" },
          ...vars
        });
      });
    };

    reveal(".showcase-head h2");
    reveal(".window", { y: 56, duration: 1.1 });
    reveal(".pillars .eyebrow", { y: 20 });
    reveal(".pillars h2");
    reveal(".nav-head h2");
    reveal(".nav-stage", { y: 56, duration: 1.1 });

    gsap.from(gsap.utils.toArray(".day-head, .feed-row", scope), {
      y: 12, opacity: 0, duration: 0.5, stagger: 0.05, ease: "power2.out",
      scrollTrigger: { trigger: scope.querySelector(".window"), start: "top 62%" }
    });
    gsap.from(".pillar", {
      y: 40, opacity: 0, duration: 0.9, stagger: 0.14, ease: "power3.out",
      scrollTrigger: { trigger: scope.querySelector(".pillar-grid"), start: "top 82%" }
    });
    gsap.from(".nav-cards .nav-card", {
      y: 24, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power2.out",
      scrollTrigger: { trigger: scope.querySelector(".nav-cards"), start: "top 88%" }
    });
    gsap.from(".footer-nav > *", {
      y: 26, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power2.out",
      scrollTrigger: { trigger: scope.querySelector(".footer-nav"), start: "top 88%" }
    });
  }, scope);

  return () => ctx.revert();
}
