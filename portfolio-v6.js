/* Portfolio V6 — new portrait and subtle scroll reveal */
(() => {
  "use strict";

  const data = window.PORTFOLIO;
  const app = document.getElementById("app");
  if (!data || !app || window.portfolioV6Loaded) return;
  window.portfolioV6Loaded = true;

  // Override the earlier portrait before main.js renders either language.
  const root = window.portfolioRoot || "./";
  data.assets.portrait = root + "assets/portrait-v6.webp";

  const style = document.createElement("style");
  style.id = "portfolio-v6-style";
  style.textContent = `
    html { scroll-behavior: smooth; }

    .v6-reveal-pending {
      opacity: .18;
      translate: 0 18px;
    }

    .v6-reveal-enter {
      animation: v6-reveal-in 720ms cubic-bezier(.22, 1, .36, 1) both;
      animation-delay: var(--v6-delay, 0ms);
    }

    @keyframes v6-reveal-in {
      from { opacity: .18; translate: 0 18px; }
      to   { opacity: 1; translate: 0 0; }
    }

    .v6-reveal-pending:focus-within,
    .v6-reveal-enter:focus-within {
      opacity: 1 !important;
      translate: none !important;
      animation: none !important;
    }

    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto !important; }
      .v6-reveal-pending, .v6-reveal-enter {
        opacity: 1 !important;
        translate: none !important;
        animation: none !important;
      }
    }
  `;
  document.head.appendChild(style);

  if (!("IntersectionObserver" in window) ||
      !("MutationObserver" in window) ||
      !window.matchMedia ||
      !window.CSS || !CSS.supports("translate", "0 18px")) return;

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const selector = [
    "#home .hero-copy > *",
    "#home .portrait-wrap",
    "#work .section-heading",
    "#work .group-heading",
    "#work .project-card",
    "#about > h2",
    "#about .about-copy > *",
    "#experience .section-heading",
    "#experience .experience-item",
    "#skills .section-heading",
    "#skills .skill-group",
    "#certificates .section-heading",
    "#certificates .cert-group > h3",
    "#certificates .certificate",
    "#contact > div > h2",
    "#contact > div > p:not(.copy-status)",
    "#contact .contact-email",
    "#contact .hero-actions",
    "#contact .social-links",
    ".detail-hero .detail-intro > *",
    ".detail-hero .detail-cover",
    ".stat-row > div",
    ".detail-sidebar",
    ".detail-article > section",
    ".detail-gallery > h2",
    ".gallery-grid > figure",
    ".credit-section",
    ".v3-carousel-section",
    ".v3-demo-section",
    ".next-project"
  ].join(",");

  const prepared = new WeakSet();
  const pending = new Set();
  const entering = new Set();
  let frame = 0;

  function finish(el) {
    el.classList.remove("v6-reveal-pending", "v6-reveal-enter");
    el.style.removeProperty("--v6-delay");
    entering.delete(el);
  }

  function reveal(el, delay = 0, immediate = false) {
    observer.unobserve(el);
    pending.delete(el);

    if (immediate || motion.matches || !el.isConnected) {
      finish(el);
      return;
    }

    el.style.setProperty("--v6-delay", delay + "ms");
    el.classList.remove("v6-reveal-pending");
    el.classList.add("v6-reveal-enter");
    entering.add(el);

    // Remove the animation class so existing card hover styles work normally.
    // The timeout also covers browsers that cancel the animation event.
    window.setTimeout(() => finish(el), 720 + delay + 100);
  }

  const observer = new IntersectionObserver(entries => {
    let n = 0;
    for (const entry of entries) {
      const el = entry.target;
      if (!pending.has(el)) continue;
      if (entry.isIntersecting) {
        reveal(el, Math.min(n++ * 65, 195));
      } else if (entry.boundingClientRect.bottom <= 0) {
        reveal(el, 0, true);
      }
    }
  }, { threshold: 0, rootMargin: "0px" });

  function scan() {
    frame = 0;
    // The language switch rebuilds the page. Release detached nodes.
    for (const el of pending) {
      if (!el.isConnected) reveal(el, 0, true);
    }

    if (motion.matches) return;
    const candidates = [...app.querySelectorAll(selector)];
    const picked = new Set(candidates);
    let visibleCount = 0;

    for (const el of candidates) {
      if (prepared.has(el)) continue;

      // Don't animate a child and its parent at the same time.
      let ancestor = el.parentElement;
      let nested = false;
      while (ancestor && ancestor !== app) {
        if (picked.has(ancestor)) {
          nested = true;
          break;
        }
        ancestor = ancestor.parentElement;
      }
      if (nested) continue;

      // Ignore hidden elements and preserve content above the current scroll.
      if (!el.getClientRects().length) continue;
      prepared.add(el);
      const rect = el.getBoundingClientRect();
      if (rect.bottom <= 0) continue;

      if (rect.top < window.innerHeight && rect.bottom > 0) {
        reveal(el, Math.min(visibleCount++ * 65, 260));
      } else {
        el.classList.add("v6-reveal-pending");
        pending.add(el);
        observer.observe(el);
      }
    }
  }

  function schedule() {
    if (!frame) frame = window.requestAnimationFrame(scan);
  }

  // Instant visibility for keyboard users.
  app.addEventListener("focusin", event => {
    const el = event.target.closest(".v6-reveal-pending, .v6-reveal-enter");
    if (el) reveal(el, 0, true);
  });

  function onMotionChange() {
    if (motion.matches) {
      for (const el of pending) reveal(el, 0, true);
      for (const el of entering) finish(el);
    } else {
      schedule();
    }
  }

  if (motion.addEventListener) motion.addEventListener("change", onMotionChange);
  else if (motion.addListener) motion.addListener(onMotionChange);

  // Works on initial rendering and on Arabic/English re-rendering.
  new MutationObserver(schedule).observe(app, {
    childList: true,
    subtree: true
  });
  schedule();
})();
