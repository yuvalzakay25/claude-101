/* ════════════════════════════════════════════════════════════════════════
   SCRIPT.JS  ·  Cinematic AI Learning OS — Lesson 4.1 · Claude ללמידה
   Lenis + GSAP/ScrollTrigger + IO scene reveal + HUD scroll-spy +
   particle field + scroll-return + RAF conductor.
   ════════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const root = document.documentElement;
  const body = document.body;

  /* ──────────────────────────────────────────────────────────────────
     GSAP setup (optional — degrades gracefully)
     ────────────────────────────────────────────────────────────────── */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ──────────────────────────────────────────────────────────────────
     LENIS — smooth scroll
     ────────────────────────────────────────────────────────────────── */
  let lenis = null;
  if (!reducedMotion && window.Lenis) {
    lenis = new Lenis({
      lerp: 0.08,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      smoothTouch: false
    });

    lenis.on('scroll', () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / max));
      root.style.setProperty('--scroll-progress', progress.toFixed(4));
      if (window.ScrollTrigger) ScrollTrigger.update();
    });

    function lenisRaf(t) { lenis.raf(t); requestAnimationFrame(lenisRaf); }
    requestAnimationFrame(lenisRaf);
    if (window.gsap) gsap.ticker.lagSmoothing(0);
  } else {
    window.addEventListener('scroll', () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      root.style.setProperty('--scroll-progress', Math.min(1, window.scrollY / max).toFixed(4));
    }, { passive: true });
  }

  /* ──────────────────────────────────────────────────────────────────
     CURSOR (light tracking — published as CSS vars; element hidden)
     ────────────────────────────────────────────────────────────────── */
  const cursor = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    lx: window.innerWidth / 2,
    ly: window.innerHeight / 2,
    enabled: !reducedMotion && !coarsePointer
  };

  if (cursor.enabled) {
    window.addEventListener('mousemove', (e) => {
      cursor.x = e.clientX;
      cursor.y = e.clientY;
    }, { passive: true });
  }

  /* ──────────────────────────────────────────────────────────────────
     PARTICLE FIELD
     ────────────────────────────────────────────────────────────────── */
  const particleCanvas = document.querySelector('.particle-field');
  const particleCtx = particleCanvas ? particleCanvas.getContext('2d') : null;
  const particles = [];

  function getParticleCount() {
    if (reducedMotion) return 0;
    const w = window.innerWidth;
    if (w < 720) return 28;
    if (w < 1100) return 55;
    return 100;
  }

  function resizeCanvas(canvas) {
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initParticles() {
    if (!particleCtx || reducedMotion) return;
    resizeCanvas(particleCanvas);
    particles.length = 0;
    const count = getParticleCount();
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.10 - 0.04,
        r: Math.random() * 1.5 + 0.5,
        a: Math.random() * 0.3 + 0.12,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function tickParticles() {
    if (!particleCtx) return;
    const W = window.innerWidth, H = window.innerHeight;
    particleCtx.clearRect(0, 0, W, H);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.phase += 0.012;
      const breath = (Math.sin(p.phase) + 1) * 0.5;
      const alpha = p.a * (0.6 + 0.4 * breath);

      if (p.x < -10) p.x = W + 10;
      if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10;
      if (p.y > H + 10) p.y = -10;

      if (cursor.enabled) {
        const d = Math.hypot(p.x - cursor.lx, p.y - cursor.ly);
        if (d < 200) {
          const boost = 1 - d / 200;
          particleCtx.fillStyle = `rgba(255, 166, 107, ${alpha + boost * 0.4})`;
        } else {
          particleCtx.fillStyle = `rgba(245, 241, 236, ${alpha})`;
        }
      } else {
        particleCtx.fillStyle = `rgba(245, 241, 236, ${alpha})`;
      }

      particleCtx.beginPath();
      particleCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      particleCtx.fill();
    }
  }

  /* ──────────────────────────────────────────────────────────────────
     RAF CONDUCTOR — cursor lerp + CSS vars + particles
     ────────────────────────────────────────────────────────────────── */
  function conductor() {
    if (cursor.enabled) {
      cursor.lx += (cursor.x - cursor.lx) * 0.18;
      cursor.ly += (cursor.y - cursor.ly) * 0.18;
      root.style.setProperty('--cursor-x', (cursor.lx / window.innerWidth).toFixed(4));
      root.style.setProperty('--cursor-y', (cursor.ly / window.innerHeight).toFixed(4));
    }

    tickParticles();

    requestAnimationFrame(conductor);
  }

  /* ──────────────────────────────────────────────────────────────────
     SCENE REVEAL via IntersectionObserver
     ────────────────────────────────────────────────────────────────── */
  const scenes = Array.from(document.querySelectorAll('.scene'));

  const sceneRevealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.setAttribute('data-revealed', 'true');
      }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });

  const sceneResetObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting && !entry.target.classList.contains('scene--hero')) {
        entry.target.removeAttribute('data-revealed');
      }
    });
  }, { rootMargin: '60% 0px 60% 0px', threshold: 0 });

  scenes.forEach(s => {
    sceneRevealObserver.observe(s);
    sceneResetObserver.observe(s);
  });

  // Hero stays revealed forever
  const hero = document.querySelector('.scene--hero');
  if (hero) hero.setAttribute('data-revealed', 'true');

  /* ──────────────────────────────────────────────────────────────────
     HUD SCROLL-SPY — current/past/future state per act
     ────────────────────────────────────────────────────────────────── */
  const hudActs = Array.from(document.querySelectorAll('.hud-act'));
  const sceneByAct = new Map();
  scenes.forEach(s => {
    const act = s.getAttribute('data-scene-act');
    if (act != null) sceneByAct.set(Number(act), s);
  });

  let lastCurrentAct = -1;
  const hudRail = document.querySelector('.hud-rail');

  function updateHudState() {
    let currentAct = 0;
    const probe = window.innerHeight * 0.4;
    scenes.forEach(s => {
      const rect = s.getBoundingClientRect();
      if (rect.top < probe && rect.bottom > probe) {
        currentAct = Number(s.getAttribute('data-scene-act') || 0);
      }
    });
    hudActs.forEach(btn => {
      const act = Number(btn.getAttribute('data-scene-act'));
      if (act < currentAct) {
        btn.setAttribute('data-state', 'past');
        btn.removeAttribute('aria-current');
      } else if (act === currentAct) {
        btn.setAttribute('data-state', 'current');
        btn.setAttribute('aria-current', 'true');
      } else {
        btn.setAttribute('data-state', 'future');
        btn.removeAttribute('aria-current');
      }
    });

    // auto-scroll the rail on small screens to keep current act visible
    if (currentAct !== lastCurrentAct && hudRail && window.innerWidth <= 840) {
      const activeBtn = hudActs.find(b => Number(b.getAttribute('data-scene-act')) === currentAct);
      if (activeBtn) {
        const btnRect  = activeBtn.getBoundingClientRect();
        const railRect = hudRail.getBoundingClientRect();
        const offset = (btnRect.left + btnRect.width / 2) - (railRect.left + railRect.width / 2);
        hudRail.scrollBy({ left: offset, behavior: 'smooth' });
      }
    }
    lastCurrentAct = currentAct;
  }

  hudActs.forEach(btn => {
    btn.addEventListener('click', () => {
      const act = Number(btn.getAttribute('data-scene-act'));
      const target = sceneByAct.get(act);
      if (!target) return;
      if (lenis) {
        lenis.scrollTo(target, { offset: -84, duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ──────────────────────────────────────────────────────────────────
     PORTAL / IN-PAGE LINKS — route through lenis when available
     ────────────────────────────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -84, duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ──────────────────────────────────────────────────────────────────
     SCROLL-RETURN BEACON
     ────────────────────────────────────────────────────────────────── */
  const scrollReturn = document.querySelector('.scroll-return');

  function updateScrollReturn() {
    if (!scrollReturn) return;
    const triggerY = window.innerHeight * 0.6;
    const visible = window.scrollY > triggerY;
    scrollReturn.setAttribute('data-state', visible ? 'visible' : 'hidden');
  }

  if (scrollReturn) {
    scrollReturn.addEventListener('click', () => {
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.4 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  /* ──────────────────────────────────────────────────────────────────
     HERO awakening — reveal HUD after first scroll/load
     ────────────────────────────────────────────────────────────────── */
  function unlockHud() { body.setAttribute('data-hud-revealed', 'true'); }
  window.addEventListener('load', () => setTimeout(unlockHud, 280));
  window.addEventListener('scroll', unlockHud, { once: true, passive: true });

  /* ──────────────────────────────────────────────────────────────────
     SCROLL EVENTS — HUD spy + scroll return
     ────────────────────────────────────────────────────────────────── */
  let scrollTicking = false;
  function onScroll() {
    if (!scrollTicking) {
      requestAnimationFrame(() => {
        updateHudState();
        updateScrollReturn();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ──────────────────────────────────────────────────────────────────
     RESIZE — re-init particle canvas
     ────────────────────────────────────────────────────────────────── */
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      initParticles();
    }, 160);
  });

  /* ──────────────────────────────────────────────────────────────────
     INIT
     ────────────────────────────────────────────────────────────────── */
  initParticles();
  updateHudState();
  updateScrollReturn();
  requestAnimationFrame(conductor);

})();
