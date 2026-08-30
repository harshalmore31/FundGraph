(() => {
  if (!window.gsap || !window.ScrollTrigger) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.registerPlugin(ScrollTrigger);

  const header = document.querySelector(".site-header");
  ScrollTrigger.create({
    start: 40,
    onEnter: () => header.classList.add("scrolled"),
    onLeaveBack: () => header.classList.remove("scrolled")
  });

  gsap.from(".hero-copy > *", { y: 28, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out" });
  gsap.from(".hero-panel", { y: 34, opacity: 0, duration: 1, delay: 0.3, ease: "power3.out" });
  gsap.from(".market-grid div", {
    opacity: 0, scale: 0.3, duration: 0.5, delay: 0.55, ease: "power2.out",
    stagger: { amount: 1.1, from: "random" }
  });

  const countUp = (target, duration, delay, trigger) => {
    const final = parseFloat(target.textContent.replace(/,/g, ""));
    const state = { v: 0 };
    const vars = {
      v: final, duration, delay, ease: "power2.out",
      onUpdate: () => { target.textContent = Math.round(state.v).toLocaleString("en-US"); }
    };
    if (trigger) vars.scrollTrigger = { trigger, start: "top 85%" };
    gsap.to(state, vars);
  };

  document.querySelectorAll(".legend-v").forEach(v => countUp(v, 1.6, 0.5));
  document.querySelectorAll(".stat-v").forEach(v => countUp(v, 1, 0.2, ".app-stats"));

  const reveal = (selector, vars) => {
    gsap.utils.toArray(selector).forEach(target => {
      gsap.from(target, Object.assign({
        y: 36, opacity: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: target, start: "top 86%" }
      }, vars));
    });
  };

  reveal(".showcase-head h2");
  reveal(".window", { y: 56, duration: 1.1 });
  reveal(".pillars .eyebrow", { y: 20 });
  reveal(".pillars h2");
  reveal(".nav-head h2");
  reveal(".nav-stage", { y: 56, duration: 1.1 });

  gsap.from(".feed > *", {
    y: 12, opacity: 0, duration: 0.5, stagger: 0.05, ease: "power2.out",
    scrollTrigger: { trigger: ".window", start: "top 62%" }
  });
  gsap.from(".pillar", {
    y: 40, opacity: 0, duration: 0.9, stagger: 0.14, ease: "power3.out",
    scrollTrigger: { trigger: ".pillar-grid", start: "top 82%" }
  });
  gsap.from(".nav-cards .nav-card", {
    y: 24, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power2.out",
    scrollTrigger: { trigger: ".nav-cards", start: "top 88%" }
  });
  gsap.from(".footer-nav > *", {
    y: 26, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power2.out",
    scrollTrigger: { trigger: ".footer-nav", start: "top 88%" }
  });
})();
