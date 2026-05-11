/* ═══════════════════════════════════════════════════════════════════════
   CLAUDE 101 · HOMEPAGE · interactions
   ═══════════════════════════════════════════════════════════════════════ */

(function () {
  "use strict";
  if (window.__CLAUDE_HOME_INIT__) return;
  window.__CLAUDE_HOME_INIT__ = true;

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ──────────────────────────────────────────────────────────────────
     1 · current year in footer
     ────────────────────────────────────────────────────────────────── */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ──────────────────────────────────────────────────────────────────
     2 · nav: scrolled state + mobile toggle
     ────────────────────────────────────────────────────────────────── */
  const nav = $("#nav");
  const menuBtn = $(".nav__menu-btn");
  const mobileMenu = $("#mobile-menu");

  let scrollTicking = false;
  const updateNavScrolled = () => {
    const y = window.scrollY;
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      if (!nav) { scrollTicking = false; return; }
      if (y > 12) nav.classList.add("is-scrolled");
      else nav.classList.remove("is-scrolled");
      scrollTicking = false;
    });
  };
  updateNavScrolled();
  window.addEventListener("scroll", updateNavScrolled, { passive: true });

  if (menuBtn && mobileMenu && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
      if (open) {
        mobileMenu.hidden = false;
      } else {
        mobileMenu.hidden = true;
      }
    });

    $$(".nav__mobile-link").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });
  }

  /* ──────────────────────────────────────────────────────────────────
     3 · reveal-on-scroll
     ────────────────────────────────────────────────────────────────── */
  const reveals = $$("[data-reveal]");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            // small natural cascade based on DOM order within shared parent
            const siblings = [...el.parentElement.querySelectorAll(":scope > [data-reveal]")];
            const idx = siblings.indexOf(el);
            const delay = Math.min(idx, 8) * 70;
            el.style.transitionDelay = delay + "ms";
            el.classList.add("is-visible");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  }

  /* ──────────────────────────────────────────────────────────────────
     4 · subtle parallax on hero background orbs
     ────────────────────────────────────────────────────────────────── */
  const orbEmber = $(".atmosphere__orb--ember");
  const orbViolet = $(".atmosphere__orb--violet");

  if (!prefersReducedMotion && orbEmber && orbViolet) {
    let raf = 0;
    let mouseX = 0.5, mouseY = 0.5;

    const apply = () => {
      raf = 0;
      if (document.hidden) return;
      const dx = (mouseX - 0.5) * 30;
      const dy = (mouseY - 0.5) * 30;
      orbEmber.style.translate  = `${dx}px ${dy}px`;
      orbViolet.style.translate = `${-dx}px ${-dy}px`;
    };

    window.addEventListener(
      "pointermove",
      (e) => {
        mouseX = e.clientX / window.innerWidth;
        mouseY = e.clientY / window.innerHeight;
        if (!raf) raf = requestAnimationFrame(apply);
      },
      { passive: true }
    );
  }

  /* ──────────────────────────────────────────────────────────────────
     5 · chapter cards · pointer-tracked highlight
     ────────────────────────────────────────────────────────────────── */
  if (!prefersReducedMotion) {
    $$(".chapter-card").forEach((card) => {
      let rect = null;
      card.addEventListener("pointerenter", () => {
        rect = card.getBoundingClientRect();
      }, { passive: true });
      card.addEventListener("pointerleave", () => {
        rect = null;
      }, { passive: true });
      card.addEventListener("pointermove", (e) => {
        if (!rect) rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--mx", x + "%");
        card.style.setProperty("--my", y + "%");
      }, { passive: true });
    });
  }

  /* ──────────────────────────────────────────────────────────────────
     6 · smooth anchor jumps (account for sticky nav)
     ────────────────────────────────────────────────────────────────── */
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
      // close mobile nav if open
      if (nav && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
        if (mobileMenu) mobileMenu.hidden = true;
      }
    });
  });

})();
