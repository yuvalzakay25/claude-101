/* ============================================================================
   Claude 101 — Shared Course Navigation
   Loaded by every lesson page. Reads <body data-lesson="X.Y"> and injects:
     - a fixed top nav (home / chapter+lesson indicator / prev+next)
     - an in-flow bottom nav (prev card · home card · next card)

   The manifest is the single source of truth for lesson order, titles,
   chapter mapping, and directory paths.
   ============================================================================ */

(function () {
  "use strict";
  if (window.__CLAUDE_NAV_INIT__) return;
  window.__CLAUDE_NAV_INIT__ = true;

  // -- Chapter map -----------------------------------------------------------
  const CHAPTERS = {
    1: "מה זה Claude?",
    2: "צעדים ראשונים עם Claude",
    3: "עבודה חכמה עם Claude",
    4: "שימושים מעשיים",
    5: "Claude לתכנות",
    6: "עבודה עם קבצים ותוכן",
    7: "מגבלות, אמינות ובטיחות",
    8: "חשיבה מתקדמת על AI"
  };

  // -- Lesson manifest -------------------------------------------------------
  // Order matters: drives prev/next.
  // `dir` is the directory under the course root, NOT URL-encoded.
  const LESSONS = [
    { id: "1.1", ch: 1, title: "מה זה Claude",                       dir: "Chapter 1 - What is Claude/1.1 - What is Claude" },
    { id: "1.2", ch: 1, title: "Claude מול Google",                  dir: "Chapter 1 - What is Claude/1.2 - Claude vs Google" },
    { id: "1.3", ch: 1, title: "איך Claude עובד",                    dir: "Chapter 1 - What is Claude/1.3 - How Claude Works" },

    { id: "2.1", ch: 2, title: "מבנה הממשק של Claude",                dir: "Chapter 2 - Getting Started with Claude/2.1 - Claude Interface Structure" },
    { id: "2.2", ch: 2, title: "לדבר עם Claude",                     dir: "Chapter 2 - Getting Started with Claude/2.2 - Talking to Claude" },
    { id: "2.3", ch: 2, title: "סוגי פרומפטים בסיסיים",                dir: "Chapter 2 - Getting Started with Claude/2.3 - Basic Prompt Types" },

    { id: "3.1", ch: 3, title: "הנדסת פרומפטים למתחילים",              dir: "Chapter 3 - Smart Work with Claude/3.1 - Prompt Engineering for Beginners" },
    { id: "3.2", ch: 3, title: "איך לשפר תשובות ב-Claude",            dir: "Chapter 3 - Smart Work with Claude/3.2 - How to Improve Answers in Claude" },
    { id: "3.3", ch: 3, title: "עבודה עם קונטקסט ב-Claude",           dir: "Chapter 3 - Smart Work with Claude/3.3 - Working with Context in Claude" },

    { id: "4.1", ch: 4, title: "Claude ללמידה",                       dir: "Chapter 4 - Practical Uses of Claude/4.1 - Claude for Learning" },
    { id: "4.2", ch: 4, title: "Claude לכתיבה",                       dir: "Chapter 4 - Practical Uses of Claude/4.2 - Claude for Writing" },
    { id: "4.3", ch: 4, title: "Claude לעבודה ועסקים",                dir: "Chapter 4 - Practical Uses of Claude/4.3 - Claude for Work and Business" },
    { id: "4.4", ch: 4, title: "Claude לחיים האישיים",                 dir: "Chapter 4 - Practical Uses of Claude/4.4 - Claude for Personal Life" },

    { id: "5.1", ch: 5, title: "תכנות עם Claude — רמת מתחילים",        dir: "Chapter 5 - Claude for Programming/5.1 - Claude for Programming Beginner Level" },
    { id: "5.2", ch: 5, title: "איך לבקש עזרה בקוד מ-Claude",          dir: "Chapter 5 - Claude for Programming/5.2 - How to Ask for Code Help from Claude" },
    { id: "5.3", ch: 5, title: "מגבלות Claude בתכנות",                 dir: "Chapter 5 - Claude for Programming/5.3 - Limitations of Claude in Programming" },

    { id: "6.1", ch: 6, title: "העלאת קבצים ל-Claude",                 dir: "Chapter 6 - Working with Files and Content in Claude/6.1 - Uploading Files to Claude" },
    { id: "6.2", ch: 6, title: "מה Claude יכול לעשות עם קבצים",        dir: "Chapter 6 - Working with Files and Content in Claude/6.2 - What Claude Can Do With Files" },

    { id: "7.1", ch: 7, title: "למה AI טועה",                          dir: "Chapter 7 - Limitations Reliability and Safety/7.1 - Why AI Makes Mistakes" },
    { id: "7.2", ch: 7, title: "איך לעבוד נכון עם Claude",             dir: "Chapter 7 - Limitations Reliability and Safety/7.2 - How to Work Right with Claude" },
    { id: "7.3", ch: 7, title: "פרטיות ובטיחות ב-Claude",              dir: "Chapter 7 - Limitations Reliability and Safety/7.3 - Claude Privacy and Safety" },

    { id: "8.1", ch: 8, title: "איך AI משנה את העולם",                 dir: "Chapter 8 - Advanced Thinking on AI/8.1 - How AI is Changing the World" },
    { id: "8.2", ch: 8, title: "AI Assistant מול בני אדם",             dir: "Chapter 8 - Advanced Thinking on AI/8.2 - AI Assistant vs Humans" },
    { id: "8.3", ch: 8, title: "העתיד של עוזרי AI",                    dir: "Chapter 8 - Advanced Thinking on AI/8.3 - The Future of AI Assistants" }
  ];

  // -- Helpers ---------------------------------------------------------------
  // Default: lessons sit 2 levels deep under the course root.
  // Pages at other depths (e.g. the syllabus, 1 level deep) override this
  // via <body data-course-root="../">.
  let ROOT = "../../";

  function encodePath(dir) {
    return dir.split("/").map(encodeURIComponent).join("/") + "/";
  }

  function url(lesson) {
    return ROOT + encodePath(lesson.dir);
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // -- SVG icons -------------------------------------------------------------
  const ICON_HOME = `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-8.5Z"
        stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
    </svg>`;

  const ICON_ARROW_RIGHT = `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M10 5l7 7-7 7M3 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

  const ICON_ARROW_LEFT = `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M14 5l-7 7 7 7M21 12H7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

  // -- Builders --------------------------------------------------------------
  function buildTopNav(cur, prev, next, idx, total) {
    const progress = idx < 0 ? 0 : Math.round(((idx + 1) / total) * 100);

    const prevAttrs = prev
      ? `href="${esc(url(prev))}" title="${esc(prev.id + " · " + prev.title)}"`
      : `aria-disabled="true" tabindex="-1"`;

    const nextAttrs = next
      ? `href="${esc(url(next))}" title="${esc(next.id + " · " + next.title)}"`
      : `aria-disabled="true" tabindex="-1"`;

    const centerHTML = cur.syllabus
      ? `
          <span class="course-nav__chapter">סקירת הקורס · Course Syllabus</span>
          <span class="course-nav__lesson">
            <span class="course-nav__lesson-num">00</span>
            <span class="course-nav__lesson-title">${esc(cur.title)}</span>
          </span>`
      : `
          <span class="course-nav__chapter">פרק ${cur.ch} · ${esc(CHAPTERS[cur.ch] || "")}</span>
          <span class="course-nav__lesson">
            <span class="course-nav__lesson-num">${esc(cur.id)}</span>
            <span class="course-nav__lesson-title">${esc(cur.title)}</span>
          </span>`;

    const nextLabel = cur.syllabus ? "התחילו" : "הבא";

    const html = `
      <div class="course-nav__inner">
        <a class="course-nav__home" href="${esc(ROOT)}" aria-label="חזרה לדף הבית של הקורס">
          ${ICON_ARROW_RIGHT}
          <span class="course-nav__home-label">לדף הקורס</span>
        </a>

        <div class="course-nav__center">${centerHTML}
        </div>

        <div class="course-nav__steps" role="group" aria-label="ניווט בין שיעורים">
          <a class="course-nav__step course-nav__step--prev" ${prevAttrs} aria-label="לשיעור הקודם">
            <span class="course-nav__step-arrow" aria-hidden="true">→</span>
            <span class="course-nav__step-label">הקודם</span>
          </a>
          <a class="course-nav__step course-nav__step--next" ${nextAttrs} aria-label="לשיעור הבא">
            <span class="course-nav__step-label">${nextLabel}</span>
            <span class="course-nav__step-arrow" aria-hidden="true">←</span>
          </a>
        </div>
      </div>

      <div class="course-nav__progress" aria-hidden="true">
        <span class="course-nav__progress-bar" style="--cnav-progress: ${progress}%"></span>
      </div>
    `;

    const el = document.createElement("header");
    el.className = "course-nav";
    el.setAttribute("dir", "rtl");
    el.setAttribute("role", "navigation");
    el.setAttribute("aria-label", "ניווט הקורס");
    el.innerHTML = html;
    return el;
  }

  function prevCardHTML(prev) {
    if (!prev) {
      return `
        <div class="course-card course-card--empty" aria-hidden="true">
          <span>
            <span class="course-card__empty-icon">⟶</span>
            אתם בתחילת הקורס
          </span>
        </div>`;
    }
    return `
      <a class="course-card course-card--prev" href="${esc(url(prev))}">
        <div class="course-card__direction">
          <span class="course-card__direction-arrow">→</span>
          <span>השיעור הקודם</span>
        </div>
        <span class="course-card__num">${esc(prev.id)}</span>
        <h3 class="course-card__title">${esc(prev.title)}</h3>
        <span class="course-card__chapter">פרק ${prev.ch} · ${esc(CHAPTERS[prev.ch] || "")}</span>
      </a>`;
  }

  function nextCardHTML(next, cur) {
    if (!next) {
      return `
        <div class="course-card course-card--empty" aria-hidden="true">
          <span>
            <span class="course-card__empty-icon">✓</span>
            סיימתם את הקורס
          </span>
        </div>`;
    }
    const directionLabel = (cur && cur.syllabus) ? "השיעור הראשון" : "השיעור הבא";
    return `
      <a class="course-card course-card--next" href="${esc(url(next))}">
        <div class="course-card__direction">
          <span>${directionLabel}</span>
          <span class="course-card__direction-arrow">←</span>
        </div>
        <span class="course-card__num">${esc(next.id)}</span>
        <h3 class="course-card__title">${esc(next.title)}</h3>
        <span class="course-card__chapter">פרק ${next.ch} · ${esc(CHAPTERS[next.ch] || "")}</span>
      </a>`;
  }

  function buildBottomNav(cur, prev, next, idx, total) {
    const el = document.createElement("section");
    el.className = "course-footer-nav";
    el.setAttribute("dir", "rtl");
    el.setAttribute("aria-label", "ניווט תחתון בקורס");

    const kicker = cur.syllabus ? "תחילת המסע" : "המשך המסע";
    const title = cur.syllabus
      ? `${total} שיעורים מחכים · בחרו איפה להתחיל`
      : `שיעור ${esc(cur.id)} מתוך ${total} · המשיכו ללמוד`;

    el.innerHTML = `
      <div class="course-footer-nav__inner">
        <div class="course-footer-nav__eyebrow">
          <span class="course-footer-nav__kicker">${kicker}</span>
          <h2 class="course-footer-nav__title">${title}</h2>
        </div>

        <div class="course-footer-nav__grid">
          ${prevCardHTML(prev)}

          <a class="course-card course-card--home" href="${esc(ROOT)}" aria-label="חזרה לדף הקורס">
            <span class="course-card__home-icon" aria-hidden="true">${ICON_HOME}</span>
            <span class="course-card__home-label">דף הקורס</span>
            <span class="course-card__home-sub">חזרה לכל הפרקים</span>
          </a>

          ${nextCardHTML(next, cur)}
        </div>
      </div>
    `;
    return el;
  }

  // -- Keyboard shortcuts: ← / → for prev / next ----------------------------
  function bindKeyboard(prev, next) {
    document.addEventListener("keydown", function (e) {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target && e.target.tagName) || "";
      if (/^(INPUT|TEXTAREA|SELECT)$/i.test(tag) || (e.target && e.target.isContentEditable)) return;

      // In RTL: ArrowRight = backward (prev), ArrowLeft = forward (next)
      if (e.key === "ArrowRight" && prev) { window.location.href = url(prev); }
      else if (e.key === "ArrowLeft" && next) { window.location.href = url(next); }
    });
  }

  // -- Auto-hide top nav on scroll-down, reveal on scroll-up ----------------
  function bindAutoHide(navEl) {
    let lastY = window.scrollY;
    let ticking = false;
    const THRESHOLD = 12;
    const SHOW_AT_TOP = 80;

    function onScroll() {
      const y = window.scrollY;
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        const dy = y - lastY;
        if (y < SHOW_AT_TOP) {
          navEl.classList.remove("course-nav--hidden");
        } else if (dy > THRESHOLD) {
          navEl.classList.add("course-nav--hidden");
        } else if (dy < -THRESHOLD) {
          navEl.classList.remove("course-nav--hidden");
        }
        lastY = y;
        ticking = false;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // -- Init ------------------------------------------------------------------
  function init() {
    const body = document.body;
    if (!body) return;
    const id = body.getAttribute("data-lesson");
    if (!id) return;

    const rootAttr = body.getAttribute("data-course-root");
    if (rootAttr) ROOT = rootAttr;

    const total = LESSONS.length;
    let cur, prev, next, idx;

    if (id === "syllabus") {
      // The syllabus is the course-overview page, not a numbered lesson.
      // Treat it as the canonical "start" — prev disabled, next = lesson 1.1.
      cur = { id: "00", ch: 0, title: "סילבוס מלא של הקורס", syllabus: true };
      prev = null;
      next = LESSONS[0];
      idx = -1;
    } else {
      idx = LESSONS.findIndex(function (l) { return l.id === id; });
      if (idx < 0) return;
      cur = LESSONS[idx];
      prev = idx > 0 ? LESSONS[idx - 1] : null;
      next = idx < LESSONS.length - 1 ? LESSONS[idx + 1] : null;
    }

    const topNav = buildTopNav(cur, prev, next, idx, total);
    const bottomNav = buildBottomNav(cur, prev, next, idx, total);

    body.insertBefore(topNav, body.firstChild);
    body.appendChild(bottomNav);
    body.classList.add("course-nav-mounted");

    bindKeyboard(prev, next);
    bindAutoHide(topNav);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
