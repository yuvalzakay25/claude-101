const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf-8');

// 1. Update title and meta
html = html.replace(/<title>.*?<\/title>/s, '<title>פרק 8.2 — AI Assistant מול בני אדם · Lesson 8.2 · Claude 101</title>');
html = html.replace(/<meta\s+name="description"\s+content=".*?"/s, '<meta name="description" content="פרק 8.2 — AI Assistant מול בני אדם · חוזקות של מכונה לעומת אדם והעתיד המשותף במודל הסנטאור."');

// 2. Update HUD Rail
const hud_html = `<header class="lesson-hud" data-hud-state="expanded" role="banner">
      <div class="hud-sigil" aria-label="זהות שיעור">
        <span class="hud-sigil__spark" aria-hidden="true"></span>
        <span class="hud-sigil__id">8.2</span>
        <span class="hud-sigil__course">Claude 101</span>
      </div>

      <nav class="hud-rail" aria-label="ניווט בין סצנות השיעור">
        <div class="hud-rail__track">
          <button class="hud-act" type="button" data-scene-act="0" data-state="current" aria-label="פתיחה">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">פתיחה</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="1" data-state="future" aria-label="השאלה">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">השאלה</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="2" data-state="future" aria-label="קיצוניות">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">קיצוניות</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="3" data-state="future" aria-label="מהירות">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">מהירות</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="4" data-state="future" aria-label="ידע">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">ידע</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="5" data-state="future" aria-label="עייפות">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">עייפות</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="6" data-state="future" aria-label="יצירתיות">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">יצירתיות</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="7" data-state="future" aria-label="רגש">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">רגש</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="8" data-state="future" aria-label="אתיקה">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">אתיקה</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="9" data-state="future" aria-label="Centaur">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">סנטאור</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="10" data-state="future" aria-label="יישום">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">יישום</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="11" data-state="future" aria-label="תובנה">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">תובנה</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="12" data-state="future" aria-label="סיכום">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">סיכום</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="13" data-state="future" aria-label="חתימה">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">חתימה</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
        </div>
      </nav>

      <div class="hud-progress-stream" aria-hidden="true"></div>

      <a class="hud-signature" href="#ownership-chamber" aria-label="חתימת בעלות">
        <span class="hud-signature__mark" aria-hidden="true">©</span>
      </a>
    </header>`;

html = html.replace(/<header class="lesson-hud".*?<\/header>/s, hud_html);

// 4. Generate Main Content
const main_content = `
    <main class="presentation-container">

      <!-- ▓▓▓ ACT 0 · Hero Awakening ▓▓▓ -->
      <section id="hero-scene" class="scene scene--hero" data-scene-mood="ember" data-scene-act="0">
        <div class="hero-atmosphere" aria-hidden="true">
          <div class="hero-glow hero-glow--ember"></div>
          <div class="hero-glow hero-glow--violet"></div>
          <div class="hero-orbital-ring"></div>
        </div>

        <div class="hero-meta">
          <span class="meta-chip">Module 8 · Lesson 8.2</span>
          <span class="meta-chip meta-chip--ember">Claude 101 · פרק 8.2</span>
        </div>

        <h1 class="hero-title">
          <span class="word">AI</span>
          <span class="word">Assistant</span>
          <br>
          <span class="word">מול</span>
          <span class="word">בני</span>
          <span class="word">אדם</span>
        </h1>

        <p class="hero-subtitle">
          זה אחד הנושאים הכי עמוקים ומעניינים בכל עולם ה-AI. כי ברגע שאנשים רואים מה מערכות כמו Claude מסוגלות לעשות — מתחילה השאלה: <strong>"האם AI טוב יותר מבני אדם?"</strong>
        </p>

        <div class="hero-actions">
          <a class="portal portal--primary" href="#act-1">
            <span class="portal__label">להתחיל במסע</span>
            <span class="portal__edge" aria-hidden="true"></span>
          </a>
          <a class="portal portal--ghost" href="#summary-holographic">
            <span class="portal__label">לסקור את התוכן</span>
          </a>
        </div>

        <div class="scroll-hint" aria-hidden="true">
          <span class="scroll-hint__label">גלול</span>
          <div class="scroll-hint__line"></div>
        </div>
      </section>

      <!-- ▓▓▓ ACT 1 · השאלה האמיתית ▓▓▓ -->
      <section
        id="act-1"
        class="scene scene--concept scene--feature"
        data-scene-mood="violet"
        data-scene-act="1"
        style="--feature-eyebrow:'השאלה הנכונה · THE RIGHT QUESTION';"
      >
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🧠 8.2 · שינוי תפיסה</span>
          <h2 class="scene-title">
            "האם AI טוב יותר מבני אדם?" זו <em>השאלה הלא נכונה.</em>
          </h2>
        </header>

        <article class="surface surface--concept surface--neural">
          <h3 class="concept-title">
            <span class="meta-chip meta-chip--ember">KEY IDEA</span>
            השאלה האמיתית
          </h3>

          <div class="stratum" data-stratum="definition">
            <p>
              השאלה האמיתית היא: <strong>"במה AI חזק — ובמה בני אדם עדיין חזקים יותר?"</strong>
            </p>
          </div>
        </article>
      </section>

      <!-- ▓▓▓ ACT 2 · קיצוניות ▓▓▓ -->
      <section id="act-2" class="scene scene--concept" data-scene-mood="teal" data-scene-act="2">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">⚠️ מלכודות</span>
          <h2 class="scene-title">
            אנשים נופלים ל<em>שתי קיצוניות.</em>
          </h2>
        </header>

        <article class="surface surface--portal iron-law">
          <div class="iron-law__pair" style="flex-direction: column; gap: 1rem;">
            <div class="iron-law__cell iron-law__cell--bad">
              <span class="iron-law__verdict">קיצוניות 1 — "AI טיפש לגמרי"</span>
              <span class="iron-law__result">אנשים שאומרים: "זה רק autocomplete"</span>
            </div>
            <div class="iron-law__cell iron-law__cell--bad">
              <span class="iron-law__verdict">קיצוניות 2 — "AI יחליף אותנו"</span>
              <span class="iron-law__result">אנשים שחושבים: "לא יהיה יותר צורך בבני אדם"</span>
            </div>
          </div>
          <p class="iron-law__caption" style="text-align: center; margin-top: 1rem;">
            המציאות הרבה יותר מורכבת: <strong>AI ובני אדם חזקים בדברים שונים לגמרי.</strong>
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 3 · מהירות (AI) ▓▓▓ -->
      <section
        id="act-3"
        class="scene scene--concept scene--feature"
        data-scene-mood="ember"
        data-scene-act="3"
        style="--feature-eyebrow:'חוזקות המכונה · MACHINE STRENGTHS';"
      >
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">⚡ 01 · מהירות עבודה</span>
          <h2 class="scene-title">
            מה ש-AI עושה בצורה <em>מדהימה.</em>
          </h2>
          <p class="scene-lede">
            וזה אחד הדברים הכי מטורפים במודלי AI: <strong>המהירות.</strong>
          </p>
        </header>

        <article class="surface surface--portal mirror-statement">
          <span class="mirror-statement__icon" aria-hidden="true">
            <svg class="icon icon--xl" style="color:rgba(255,180,150,0.95);"><use href="#icon-bolt"/></svg>
          </span>
          <h3 class="mirror-statement__title">Claude יכול תוך שניות:</h3>
          <ul class="mirror-statement__list">
            <li><strong>✅ לנתח טקסטים</strong></li>
            <li><strong>✅ לכתוב קוד</strong></li>
            <li><strong>✅ לסכם מסמכים</strong></li>
            <li><strong>✅ לייצר רעיונות ולהשוות מידע</strong></li>
          </ul>
          <p class="mirror-statement__final">
            דברים שפעם לקחו שעות או ימים קורים בשניות. <strong>זה שינוי עצום בפרודוקטיביות האנושית.</strong>
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 4 · כמות ידע ▓▓▓ -->
      <section id="act-4" class="scene scene--concept" data-scene-mood="violet" data-scene-act="4">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">📚 02 · ידע רוחבי</span>
          <h2 class="scene-title">
            כמות ידע <em>עצומה.</em>
          </h2>
          <p class="scene-lede">
            Claude אומן על ספרים, קוד, מאמרים ושיחות בקנה מידה שאף בן אדם לא יכול לקרוא בחיים שלמים.
          </p>
        </header>

        <article class="surface surface--concept surface--neural">
          <div class="stratum" data-stratum="definition">
            <p>
              ולכן AI יכול: לחבר תחומים, לזהות Patterns, לשלוף מידע מהר, להשוות רעיונות ולהסביר מגוון עצום של נושאים.
            </p>
          </div>
        </article>

        <article class="surface surface--portal gold-rule" style="margin-top:2rem;">
          <span class="meta-chip meta-chip--warn">⚠️ אזהרה קריטית</span>
          <p>
            <strong>כמות ידע ≠ הבנה אנושית.</strong><br>
            AI לא באמת "חי" את העולם, חווה רגשות או מחזיק תודעה.
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 5 · עייפות ▓▓▓ -->
      <section id="act-5" class="scene scene--concept" data-scene-mood="teal" data-scene-act="5">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🔄 03 · התמדה</span>
          <h2 class="scene-title">
            עבודה ללא <em>עייפות.</em>
          </h2>
        </header>

        <article class="surface surface--concept surface--neural">
          <div class="stratum" data-stratum="intuition">
            <p>
              AI לא מתעייף, משתעמם או מאבד ריכוז. הוא יכול לבצע שוב ושוב סיכומים, ניתוחים וכתיבה בלי ירידה באנרגיה.
            </p>
          </div>
        </article>
      </section>

      <!-- ▓▓▓ ACT 6 · יצירתיות אנושית ▓▓▓ -->
      <section
        id="act-6"
        class="scene scene--concept scene--feature"
        data-scene-mood="ember"
        data-scene-act="6"
        style="--feature-eyebrow:'חוזקות אנושיות · HUMAN STRENGTHS';"
      >
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🎨 01 · יצירתיות</span>
          <h2 class="scene-title">
            יצירתיות <em>אמיתית.</em>
          </h2>
          <p class="scene-lede">
            וזה החלק שהרבה אנשים לא מבינים לעומק.
          </p>
        </header>

        <article class="surface surface--concept surface--neural">
          <h3 class="concept-title">
            <span class="meta-chip meta-chip--ember">ההבדל הדק</span>
            סימולציה מול מקוריות
          </h3>

          <div class="stratum" data-stratum="definition">
            <p>
              <strong>AI יכול:</strong> לשלב רעיונות קיימים, לחקות סגנונות וליצור וריאציות.<br>
              <strong>אבל בני אדם:</strong> עדיין חזקים מאוד ב<em>יצירת משמעות חדשה באמת</em>.
            </p>
          </div>

          <div class="stratum" data-stratum="intuition">
            <span class="stratum__label">למה?</span>
            <p>
              כי יצירתיות אנושית מגיעה מחיים אמיתיים, רגשות, כאב וחלומות. AI לא חווה ילדות, מרגיש פחד או מתאהב. ולכן קשה לו לסמלץ סוגים מסוימים של יצירתיות.
            </p>
          </div>
        </article>
      </section>

      <!-- ▓▓▓ ACT 7 · רגש ואמפתיה ▓▓▓ -->
      <section id="act-7" class="scene scene--concept" data-scene-mood="violet" data-scene-act="7">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">❤️ 02 · אמפתיה</span>
          <h2 class="scene-title">
            רגש ואמפתיה <em>אמיתית.</em>
          </h2>
        </header>

        <article class="surface surface--portal iron-law">
          <div class="iron-law__pair">
            <div class="iron-law__cell iron-law__cell--bad">
              <span class="iron-law__verdict">המכונה (AI)</span>
              <span class="iron-law__arrow" aria-hidden="true">→</span>
              <span class="iron-law__result">עושה Simulation של רגש</span>
            </div>
            <div class="iron-law__cell iron-law__cell--good">
              <span class="iron-law__verdict">האדם (Human)</span>
              <span class="iron-law__arrow" aria-hidden="true">→</span>
              <span class="iron-law__result">חווה Emotion אמיתי</span>
            </div>
          </div>
          <p class="iron-law__caption" style="text-align:center; padding-top: 1rem;">
            וזה קריטי בתחומים כמו: <strong>טיפול, מנהיגות, חינוך, ויחסים אנושיים.</strong>
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 8 · אתיקה ▓▓▓ -->
      <section id="act-8" class="scene scene--concept" data-scene-mood="teal" data-scene-act="8">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">⚖️ 03 · מוסר ושיפוט</span>
          <h2 class="scene-title">
            אתיקה ושיפוט <em>מוסרי.</em>
          </h2>
        </header>

        <article class="surface surface--concept surface--neural">
          <div class="stratum" data-stratum="runtime">
            <p>
              AI לא באמת מבין מוסר, לא מחזיק ערכים, ולא לוקח אחריות. הוא פשוט מזהה Patterns בטקסט.<br>
              אבל בעולם האמיתי, הרבה החלטות דורשות <strong>אחריות ושיקול דעת.</strong>
            </p>
            <p>
              ולכן בני אדם חייבים להיות <strong>In The Loop</strong> (בלולאת קבלת ההחלטות).
            </p>
          </div>
        </article>
      </section>

      <!-- ▓▓▓ ACT 9 · Centaur ▓▓▓ -->
      <section
        id="act-9"
        class="scene scene--concept scene--feature"
        data-scene-mood="ember"
        data-scene-act="9"
        style="--feature-eyebrow:'העתיד המשותף · THE CENTAUR MODEL';"
      >
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🤝 מודל עבודה חדש</span>
          <h2 class="scene-title">
            מודל ה-Centaur — <em>שיתוף פעולה אדם-מכונה.</em>
          </h2>
          <p class="scene-lede">
            המונח מגיע מהיצור המיתולוגי (חצי אדם — חצי סוס). זהו אחד הרעיונות הכי חשובים לעתיד של עבודה עם AI.
          </p>
        </header>

        <article class="surface surface--portal gold-rule">
          <span class="meta-chip meta-chip--warn">🌟 העתיד האמיתי</span>
          <p style="text-align: center; font-size: 1.2rem;">
            לא <strong>AI לבד</strong>.<br>
            ולא <strong>אדם לבד</strong>.<br>
            אלא: <strong>שיתוף פעולה ביניהם.</strong>
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 10 · יישום ▓▓▓ -->
      <section id="act-10" class="scene scene--concept" data-scene-mood="violet" data-scene-act="10">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">💡 מקרים מעשיים</span>
          <h2 class="scene-title">
            איך זה נראה <em>בפועל?</em>
          </h2>
        </header>

        <article class="surface surface--hologram tone-grid" aria-label="Use cases">
          <ol class="tone-grid__items" style="grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));">
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-bolt"/></svg></span>
              <h4 class="tone-card__title">💻 מתכנת + AI</h4>
              <p style="font-size: 0.9rem; color: var(--text-secondary);">
                <strong>AI:</strong> מסביר, מציע קוד ועוזר ב-Debugging.<br>
                <strong>אדם:</strong> מתכנן מערכת, מבין צרכים ומקבל החלטות.
              </p>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-sparkle"/></svg></span>
              <h4 class="tone-card__title">✍️ יוצר + AI</h4>
              <p style="font-size: 0.9rem; color: var(--text-secondary);">
                <strong>AI:</strong> נותן רעיונות ובונה טיוטות.<br>
                <strong>אדם:</strong> מביא אותנטיות, קול אישי ויצירתיות אמיתית.
              </p>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-grad"/></svg></span>
              <h4 class="tone-card__title">📚 תלמיד + AI</h4>
              <p style="font-size: 0.9rem; color: var(--text-secondary);">
                <strong>AI:</strong> מסביר, מפרק מושגים ומתרגל.<br>
                <strong>אדם:</strong> חושב, מפתח הבנה אמיתית ומוודא איכות.
              </p>
            </li>
          </ol>
        </article>
      </section>

      <!-- ▓▓▓ ACT 11 · תובנה ▓▓▓ -->
      <section id="act-11" class="scene scene--concept" data-scene-mood="teal" data-scene-act="11">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">⚠️ האזהרה</span>
          <h2 class="scene-title">
            מתי המודל <em>נופל?</em>
          </h2>
        </header>

        <article class="surface surface--concept surface--neural">
          <h3 class="concept-title">
            <span class="meta-chip meta-chip--ember">KEY IDEA</span>
            העצמה, לא החלפה
          </h3>

          <div class="stratum" data-stratum="definition">
            <p>
              Centaur טוב עובד רק כאשר האדם חושב, בודק, מבין ומפעיל ביקורתיות.<br>
              <strong>אם האדם מפסיק לחשוב — המערכת כולה נחלשת.</strong>
            </p>
          </div>
          
          <div class="stratum" data-stratum="runtime">
            <p>
              בעתיד, היתרון הגדול לא יהיה רק <em>"כמה אתה יודע"</em> אלא <strong>"כמה טוב אתה יודע לעבוד יחד עם AI"</strong>.
            </p>
          </div>
        </article>
      </section>

      <!-- ▓▓▓ ACT 12 · Summary ▓▓▓ -->
      <section id="summary-holographic" class="scene scene--summary" data-scene-mood="violet" data-scene-act="12">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header scene-header--centered">
          <span class="meta-chip meta-chip--violet">🎓 Summary · סיכום הפרק</span>
          <h2 class="scene-title">
            מה שלמדנו <em>בפרק 8.2.</em>
          </h2>
        </header>

        <article class="surface surface--portal constellation-frame">
          <span class="meta-chip meta-chip--violet">🌌 Knowledge Summary · סיכום הידע</span>

          <ol class="constellation-list" aria-label="סיכום הפרק">
             <li class="constellation-list__item">
              <span class="constellation-list__num">01</span>
              <p class="constellation-list__text"><strong>השאלה הנכונה</strong> — לא מי יותר טוב, אלא באילו תחומים כל אחד מאיתנו מצטיין.</p>
            </li>
            <li class="constellation-list__item">
              <span class="constellation-list__num">02</span>
              <p class="constellation-list__text"><strong>חוזקות ה-AI</strong> — מהירות עבודה, גישה לכמות עצומה של ידע, ויכולת פעולה ללא עייפות.</p>
            </li>
            <li class="constellation-list__item">
              <span class="constellation-list__num">03</span>
              <p class="constellation-list__text"><strong>חוזקות בני האדם</strong> — יצירתיות אותנטית, אמפתיה ורגש אמיתי, ויכולת לקבל החלטות אתיות עם שיקול דעת ואחריות.</p>
            </li>
            <li class="constellation-list__item">
              <span class="constellation-list__num">04</span>
              <p class="constellation-list__text"><strong>מודל ה-Centaur</strong> — מודל העתיד בו האדם והמכונה עובדים בשיתוף פעולה במקום להחליף זה את זה (העצמה במקום החלפה).</p>
            </li>
          </ol>

          <p class="constellation-frame__caption" style="margin-top: 2rem; text-align: center; font-size: 1.1rem;">
            <strong>👇 התובנה הכי חשובה בכל עולם ה-AI:</strong><br>
            העתיד כנראה לא שייך רק ל-AI —<br>
            <em>אלא לאנשים שיודעים לשלב בין אינטליגנציה אנושית לאינטליגנציה מלאכותית.</em>
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 13 · OWNERSHIP CHAMBER ▓▓▓ -->
      <section
        id="ownership-chamber"
        class="scene scene--ownership ownership-chamber"
        data-scene-mood="ember"
        data-scene-act="13"
      >
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <div class="ownership-chamber__atmosphere" aria-hidden="true">
          <div class="ownership-chamber__seal-ring ownership-chamber__seal-ring--outer"></div>
          <div class="ownership-chamber__seal-ring ownership-chamber__seal-ring--mid"></div>
          <div class="ownership-chamber__seal-ring ownership-chamber__seal-ring--inner"></div>
          <div class="ownership-chamber__spark"></div>
        </div>

        <div class="completion-seal" role="status" aria-label="השיעור הושלם">
          <div class="completion-seal__badge" aria-hidden="true">
            <svg class="icon"><use href="#icon-check"/></svg>
          </div>
          <h3 class="completion-seal__title">סיימת את השיעור</h3>
          <p class="completion-seal__subtitle">AI Assistant מול בני אדם · המסע הושלם</p>
          <div class="completion-seal__divider" aria-hidden="true"></div>
        </div>

        <header class="scene-header scene-header--centered">
          <span class="meta-chip">חתימת בעלות</span>
          <h2 class="scene-title">המחבר של השיעור</h2>
        </header>

        <div class="signature-glyph" aria-label="חתימה הולוגרפית של היוצר">
          <span class="signature-glyph__char">י</span>
          <span class="signature-glyph__char">ו</span>
          <span class="signature-glyph__char">ב</span>
          <span class="signature-glyph__char">ל</span>
          <span class="signature-glyph__space" aria-hidden="true"></span>
          <span class="signature-glyph__char">ז</span>
          <span class="signature-glyph__char">כ</span>
          <span class="signature-glyph__char">א</span>
          <span class="signature-glyph__char">י</span>
        </div>

        <p class="ownership-name">יובל זכאי</p>

        <ul class="ownership-contact" aria-label="פרטי קשר של היוצר">
          <li>
            <a class="meta-chip meta-chip--ember ownership-contact__chip" href="mailto:yuvalzakay25@gmail.com">
              yuvalzakay25@gmail.com
            </a>
          </li>
          <li>
            <a class="meta-chip meta-chip--ember ownership-contact__chip" href="tel:+972533339341">
              053-3339341
            </a>
          </li>
        </ul>

        <article class="surface surface--hologram copyright-seal">
          <p class="copyright-seal__year">© 2026</p>
          <p class="copyright-seal__clause">
            כל הזכויות שמורות ליובל זכאי. אסור לשכפל, להפיץ או ללמד מחומר זה
            ללא רישיון בכתב מהיוצר.
          </p>
          <p class="copyright-seal__sub">
            השיעור הוא חלק מהקורס "Claude 101" — Module 8 · Lesson 8.2 · AI Assistant מול בני אדם.
          </p>
        </article>
      </section>
    </main>
`;

html = html.replace(/<main class="presentation-container">.*?<\/main>/s, main_content);

fs.writeFileSync('index.html', html, 'utf-8');

console.log("HTML generated successfully.");
