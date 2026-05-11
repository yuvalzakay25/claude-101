const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf-8');

// 1. Update title and meta
html = html.replace(/<title>.*?<\/title>/s, '<title>פרק 8 — חשיבה מתקדמת על AI · Lesson 8.1 · Claude 101</title>');
html = html.replace(/<meta\s+name="description"\s+content=".*?"/s, '<meta name="description" content="פרק 8.1 — איך AI משנה את העולם · Module 8 · Lesson 8.1 — AI הוא שינוי תשתיתי שלוקח אותנו לעידן של עבודה קוגניטיבית."');

// 2. Update HUD Rail
const hud_html = `<header class="lesson-hud" data-hud-state="expanded" role="banner">
      <div class="hud-sigil" aria-label="זהות שיעור">
        <span class="hud-sigil__spark" aria-hidden="true"></span>
        <span class="hud-sigil__id">8.1</span>
        <span class="hud-sigil__course">Claude 101</span>
      </div>

      <nav class="hud-rail" aria-label="ניווט בין סצנות השיעור">
        <div class="hud-rail__track">
          <button class="hud-act" type="button" data-scene-act="0" data-state="current" aria-label="פתיחה">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">פתיחה</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="1" data-state="future" aria-label="מה למדנו">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">מה למדנו</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="2" data-state="future" aria-label="התפיסה">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">התפיסה</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="3" data-state="future" aria-label="מהפכת תשתית">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">תשתית</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="4" data-state="future" aria-label="השינוי בעולם">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">השינוי</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="5" data-state="future" aria-label="עבודה קוגניטיבית">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">קוגניטיבי</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="6" data-state="future" aria-label="שוק העבודה">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">שוק העבודה</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="7" data-state="future" aria-label="שינוי משימות">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">שינוי משימות</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="8" data-state="future" aria-label="השילוב">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">השילוב</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="9" data-state="future" aria-label="למידה אקדמית">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">האקדמיה</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="10" data-state="future" aria-label="מורה אישי">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">מורה אישי</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="11" data-state="future" aria-label="יצירת תוכן">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">יצירת תוכן</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="12" data-state="future" aria-label="אתגרי התוכן">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">אתגרים</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="13" data-state="future" aria-label="תובנה היסטורית">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">תובנה</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="14" data-state="future" aria-label="סיכום">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">סיכום</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="15" data-state="future" aria-label="חתימה">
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
          <span class="meta-chip">Module 8 · Lesson 8.1</span>
          <span class="meta-chip meta-chip--ember">Claude 101 · פרק 8</span>
        </div>

        <h1 class="hero-title">
          <span class="word">פרק</span>
          <span class="word">8</span>
          <span class="word">—</span>
          <span class="word">חשיבה</span>
          <span class="word">מתקדמת</span>
          <span class="word">על</span>
          <span class="word">AI</span>
        </h1>

        <p class="hero-subtitle">
          לא "איך להשתמש ב-AI", אלא: <strong>מה AI עושה לעולם עצמו.</strong>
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

      <!-- ▓▓▓ ACT 1 · Recap ▓▓▓ -->
      <section
        id="act-1"
        class="scene scene--concept scene--feature"
        data-scene-mood="violet"
        data-scene-act="1"
        style="--feature-eyebrow:'סיכום ביניים · WHAT WE LEARNED';"
      >
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">📚 8.0 · סיכום ביניים</span>
          <h2 class="scene-title">
            מה למדנו <em>עד עכשיו?</em>
          </h2>
          <p class="scene-lede">
            רגע לפני שאנחנו צוללים להשפעה של AI על העולם, בואו ניזכר במה שעברנו.
          </p>
        </header>

        <article class="surface surface--portal mirror-statement">
          <span class="mirror-statement__icon" aria-hidden="true">
            <svg class="icon icon--xl" style="color:rgba(180,150,255,0.95);"><use href="#icon-check"/></svg>
          </span>
          <h3 class="mirror-statement__title">עד עכשיו למדנו:</h3>
          <ul class="mirror-statement__list">
            <li><strong>✅ איך לעבוד עם Claude</strong></li>
            <li><strong>✅ איך לכתוב Prompts</strong></li>
            <li><strong>✅ איך להשתמש ב-AI ללמידה, עבודה ותכנות</strong></li>
            <li><strong>✅ איך לבדוק מידע</strong></li>
            <li><strong>✅ איך לעבוד בצורה בטוחה ואחראית</strong></li>
          </ul>
          <p class="mirror-statement__final">
            <strong>אבל עכשיו... אנחנו מגיעים למשהו הרבה יותר גדול.</strong>
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 2 · התפיסה ▓▓▓ -->
      <section
        id="act-2"
        class="scene scene--concept scene--feature"
        data-scene-mood="ember"
        data-scene-act="2"
        style="--feature-eyebrow:'התפיסה הציבורית · PUBLIC PERCEPTION';"
      >
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🧠 8.1 · הבנת התופעה</span>
          <h2 class="scene-title">
            זה אולי החלק הכי <em>חשוב להבין.</em>
          </h2>
          <p class="scene-lede">
            כי הרבה אנשים מסתכלים על AI בתור "אפליקציה", "כלי", או "צ'אט". אבל מקצועית — זה משהו אחר לגמרי.
          </p>
        </header>

        <article class="surface surface--portal iron-law">
          <span class="meta-chip meta-chip--ember">📌 Infrastructure Shift</span>

          <div class="iron-law__pair">
            <div class="iron-law__cell iron-law__cell--bad">
              <span class="iron-law__verdict">התפיסה השגויה</span>
              <span class="iron-law__arrow" aria-hidden="true">→</span>
              <span class="iron-law__result">"עוד אפליקציה שמקלה על החיים"</span>
            </div>
            <div class="iron-law__cell iron-law__cell--good">
              <span class="iron-law__verdict">התפיסה המקצועית</span>
              <span class="iron-law__arrow" aria-hidden="true">→</span>
              <span class="iron-law__result">AI הוא <strong>שינוי תשתיתי (Infrastructure Shift)</strong></span>
            </div>
          </div>
        </article>
      </section>

      <!-- ▓▓▓ ACT 3 · מהפכת התשתית ▓▓▓ -->
      <section id="act-3" class="scene scene--concept" data-scene-mood="teal" data-scene-act="3">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">⚙️ Concept 01 · מהפכת התשתית</span>
          <h2 class="scene-title">
            מה זה <em>אומר?</em>
          </h2>
        </header>

        <article class="surface surface--portal mirror-statement">
          <span class="mirror-statement__icon" aria-hidden="true">
            <svg class="icon icon--xl" style="color:rgba(100,200,200,0.95);"><use href="#icon-globe"/></svg>
          </span>
          <h3 class="mirror-statement__title">כמו ש:</h3>
          <ul class="mirror-statement__list">
            <li><strong>האינטרנט שינה את העולם</strong></li>
            <li><strong>הסמארטפון שינה את העולם</strong></li>
            <li><strong>החשמל שינה את העולם</strong></li>
          </ul>
          <p class="mirror-statement__final">
            <strong>AI מתחיל לשנות הכל:</strong> עבודה, חינוך, יצירה, עסקים, תכנות, תקשורת, וקבלת החלטות.
          </p>
        </article>

        <article class="surface surface--concept surface--neural" style="margin-top: 2rem;">
          <h3 class="concept-title">
            <span class="meta-chip meta-chip--ember">⚠️ IMPORTANT</span>
            אנחנו ממש בתחילת המהפכה
          </h3>
          <div class="stratum" data-stratum="intuition">
            <p>
              אנשים לפעמים חושבים "ה-AI כבר הגיע לשיא". אבל מקצועית — כנראה שאנחנו עדיין <strong>בשלבים הראשונים מאוד.</strong>
            </p>
          </div>
        </article>
      </section>

      <!-- ▓▓▓ ACT 4 · השינוי (8.1) ▓▓▓ -->
      <section
        id="act-4"
        class="scene scene--concept scene--feature"
        data-scene-mood="violet"
        data-scene-act="4"
        style="--feature-eyebrow:'השאלה הגדולה · THE BIG QUESTION';"
      >
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🌍 8.1 · איך AI משנה את העולם</span>
          <h2 class="scene-title">
            מה <em>מיוחד</em> ב-AI לעומת טכנולוגיות קודמות?
          </h2>
          <p class="scene-lede">
            רוב הטכנולוגיות בעבר (כמו מנועים, מכונות, ורובוטים תעשייתיים) החליפו <strong>כוח פיזי</strong> או <strong>עבודה ידנית</strong>.
          </p>
        </header>
      </section>

      <!-- ▓▓▓ ACT 5 · עבודה קוגניטיבית ▓▓▓ -->
      <section id="act-5" class="scene scene--concept" data-scene-mood="ember" data-scene-act="5">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🧠 Core Shift · עבודה קוגניטיבית</span>
          <h2 class="scene-title">
            אבל AI משפיע על משהו <em>אחר לגמרי.</em>
          </h2>
          <p class="scene-lede">
            בפעם הראשונה, מערכות מחשב מתחילות לבצע משימות שפעם נחשבו <strong>"אנושיות בלבד"</strong>.
          </p>
        </header>

        <article class="surface surface--hologram tone-grid" aria-label="עבודה קוגניטיבית">
          <header class="verb-matrix__header">
            <span class="meta-chip meta-chip--violet">⚡ Cognitive Work</span>
            <h3 class="verb-matrix__title">למשל:</h3>
          </header>
          <ol class="tone-grid__items" style="grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));">
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-brain"/></svg></span>
              <h4 class="tone-card__title">חשיבה</h4>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-document"/></svg></span>
              <h4 class="tone-card__title">כתיבה</h4>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-search"/></svg></span>
              <h4 class="tone-card__title">ניתוח</h4>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-layers"/></svg></span>
              <h4 class="tone-card__title">תכנון</h4>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-sparkle"/></svg></span>
              <h4 class="tone-card__title">יצירה</h4>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-grad"/></svg></span>
              <h4 class="tone-card__title">למידה</h4>
            </li>
          </ol>
          <p class="constellation-frame__caption" style="margin-top:2rem; text-align:center;">
             זה משנה את הדרך שבה בני אדם עובדים: לא רק <strong>מה עושים</strong> אלא <strong>איך עובדים בכלל.</strong>
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 6 · שוק העבודה ▓▓▓ -->
      <section id="act-6" class="scene scene--concept" data-scene-mood="teal" data-scene-act="6">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">💼 Impact 01 · שוק העבודה</span>
          <h2 class="scene-title">
            השינוי <em>בשוק העבודה.</em>
          </h2>
          <p class="scene-lede">
            וזה אחד הנושאים הכי מדוברים בעולם כרגע. אנשים שואלים: <strong>"האם AI יחליף עבודות?"</strong>
          </p>
        </header>

        <article class="surface surface--portal iron-law">
          <span class="meta-chip meta-chip--ember">📌 המציאות</span>
          <p class="iron-law__caption">
            והתשובה המקצועית היא: <strong>זה מורכב יותר מ"כן" או "לא"</strong>.
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 7 · שינוי משימות ▓▓▓ -->
      <section id="act-7" class="scene scene--concept" data-scene-mood="violet" data-scene-act="7">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🔄 Concept 02 · שינוי משימות</span>
          <h2 class="scene-title">
            מה שקורה <em>בפועל.</em>
          </h2>
        </header>

        <article class="surface surface--concept surface--neural">
          <h3 class="concept-title">
            <span class="meta-chip meta-chip--ember">KEY IDEA</span>
            לא מחליף, משנה
          </h3>

          <div class="stratum" data-stratum="definition">
            <p>
              AI לא תמיד: מחליף <strong>מקצוע שלם</strong>.<br>
              אלא: משנה את <strong>המשימות בתוך המקצוע</strong>.
            </p>
          </div>

          <div class="stratum" data-stratum="intuition">
            <span class="stratum__label">🎬 לדוגמה: המפתח</span>
            <p>
              פעם מפתח היה כותב הרבה Boilerplate, מחפש Documentation שעות, ועושה Debugging בסיסי לבד.<br>
              היום <strong>AI יכול לעזור בזה.</strong>
            </p>
          </div>
        </article>
      </section>

      <!-- ▓▓▓ ACT 8 · השילוב ▓▓▓ -->
      <section
        id="act-8"
        class="scene scene--concept scene--feature"
        data-scene-mood="ember"
        data-scene-act="8"
        style="--feature-eyebrow:'המודל החדש · THE NEW MODEL';"
      >
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🤝 Human + AI</span>
          <h2 class="scene-title">
            אז מה <em>משתנה?</em>
          </h2>
          <p class="scene-lede">
            הערך של האדם עובר יותר לכיוון של יכולות חדשות, ובעתיד, הרבה עבודות יהפכו לשיתוף פעולה.
          </p>
        </header>

        <article class="surface surface--hologram tone-grid" aria-label="Human + AI Collaboration">
          <header class="verb-matrix__header">
            <span class="meta-chip meta-chip--violet">✨ המוקד החדש</span>
            <h3 class="verb-matrix__title">הערך של האדם עובר ל:</h3>
          </header>
          <ol class="tone-grid__items" style="grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));">
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-brain"/></svg></span>
              <h4 class="tone-card__title">חשיבה</h4>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-sparkle"/></svg></span>
              <h4 class="tone-card__title">יצירתיות</h4>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-target"/></svg></span>
              <h4 class="tone-card__title">החלטות</h4>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-layers"/></svg></span>
              <h4 class="tone-card__title">הבנת מערכות</h4>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-balance"/></svg></span>
              <h4 class="tone-card__title">ביקורתיות</h4>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-chat"/></svg></span>
              <h4 class="tone-card__title">תקשורת</h4>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-scope"/></svg></span>
              <h4 class="tone-card__title">אסטרטגיה</h4>
            </li>
          </ol>
        </article>

        <article class="surface surface--portal iron-law" style="margin-top:2rem;">
          <span class="meta-chip meta-chip--ember">📌 Human + AI Collaboration</span>

          <div class="iron-law__pair">
            <div class="iron-law__cell iron-law__cell--bad">
              <span class="iron-law__verdict">בעבר / טעות</span>
              <span class="iron-law__arrow" aria-hidden="true">→</span>
              <span class="iron-law__result">אדם לבד <strong>או</strong> AI לבד</span>
            </div>
            <div class="iron-law__cell iron-law__cell--good">
              <span class="iron-law__verdict">המודל החדש</span>
              <span class="iron-law__arrow" aria-hidden="true">→</span>
              <span class="iron-law__result"><strong>שילוב ביניהם</strong></span>
            </div>
          </div>
          <p class="iron-law__caption" style="text-align:center; padding-top: 1rem;">
            זה כבר קורה עכשיו ב: <strong>תכנות, עיצוב, שיווק, כתיבה, שירות לקוחות, מחקר, וחינוך.</strong>
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 9 · למידה אקדמית ▓▓▓ -->
      <section id="act-9" class="scene scene--concept" data-scene-mood="teal" data-scene-act="9">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🎓 Impact 02 · למידה אקדמית</span>
          <h2 class="scene-title">
            השינוי <em>בלמידה האקדמית.</em>
          </h2>
          <p class="scene-lede">
            וזה תחום שעובר מהפכה מטורפת. פעם למידה הייתה בעיקר: לקרוא, לשנן, להקשיב להרצאות, ולחפש מידע לבד.
          </p>
        </header>

        <article class="surface surface--portal mirror-statement">
          <span class="mirror-statement__icon" aria-hidden="true">
            <svg class="icon icon--xl" style="color:rgba(100,200,200,0.95);"><use href="#icon-grad"/></svg>
          </span>
          <h3 class="mirror-statement__title">היום AI מאפשר:</h3>
          <ul class="mirror-statement__list">
            <li><strong>✅ למידה מותאמת אישית</strong></li>
            <li><strong>✅ הסברים אינטראקטיביים</strong></li>
            <li><strong>✅ תרגול דינמי</strong></li>
            <li><strong>✅ שאלות בזמן אמת</strong></li>
            <li><strong>✅ פירוק מושגים מורכבים</strong></li>
          </ul>
        </article>
      </section>

      <!-- ▓▓▓ ACT 10 · מורה אישי ▓▓▓ -->
      <section id="act-10" class="scene scene--concept" data-scene-mood="violet" data-scene-act="10">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🤖 Concept 03 · מודל הלמידה</span>
          <h2 class="scene-title">
            זה משנה את <em>כל מודל הלמידה.</em>
          </h2>
        </header>

        <article class="surface surface--concept surface--neural">
          <h3 class="concept-title">
            <span class="meta-chip meta-chip--ember">KEY IDEA</span>
            קצב אישי
          </h3>

          <div class="stratum" data-stratum="intuition">
            <p>
              פעם כולם למדו כמעט אותו דבר. היום כל אדם יכול ללמוד <strong>בקצב ובסגנון שמתאים לו</strong>.<br>
              זה עצום — כי פתאום כל תלמיד, סטודנט, מתכנת ויוצר יכול לקבל <strong>מורה אישי דיגיטלי.</strong>
            </p>
          </div>
        </article>

        <article class="surface surface--portal gold-rule" style="margin-top:2rem;">
          <span class="meta-chip meta-chip--warn">⚠️ אבל פה יש גם סכנה</span>
          <p>
            אם אנשים מעתיקים עבודות, לא חושבים ולא מפתחים הבנה אמיתית — <strong>AI עלול לפגוע בלמידה במקום לעזור לה.</strong><br>
            ולכן עולם החינוך מתחיל להשתנות: לא רק <em>מה</em> לומדים, אלא <em>איך</em> לומדים.
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 11 · יצירת תוכן ▓▓▓ -->
      <section id="act-11" class="scene scene--concept" data-scene-mood="ember" data-scene-act="11">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🎨 Impact 03 · יצירת תוכן</span>
          <h2 class="scene-title">
            איך יצירת תוכן הופכת <em>לזמינה לכולם.</em>
          </h2>
          <p class="scene-lede">
            פעם כדי ליצור תוכן מקצועי היה צריך: ציוד, תוכנות, ניסיון, צוות, כסף וזמן.
          </p>
        </header>

        <article class="surface surface--portal mirror-statement">
          <span class="mirror-statement__icon" aria-hidden="true">
            <svg class="icon icon--xl" style="color:rgba(255,180,150,0.95);"><use href="#icon-sparkle"/></svg>
          </span>
          <h3 class="mirror-statement__title">היום AI מאפשר (גם בלי רקע):</h3>
          <ul class="mirror-statement__list">
            <li><strong>✅ לכתוב</strong></li>
            <li><strong>✅ ליצור תמונות</strong></li>
            <li><strong>✅ לערוך וידאו</strong></li>
            <li><strong>✅ לייצר רעיונות</strong></li>
            <li><strong>✅ לבנות Scripts</strong></li>
            <li><strong>✅ ליצור עיצובים</strong></li>
          </ul>
        </article>
      </section>

      <!-- ▓▓▓ ACT 12 · אתגרי התוכן ▓▓▓ -->
      <section id="act-12" class="scene scene--concept" data-scene-mood="teal" data-scene-act="12">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🌐 Concept 04 · אתגרי התוכן</span>
          <h2 class="scene-title">
            וזה משנה את <em>האינטרנט כולו.</em>
          </h2>
          <p class="scene-lede">
            כי פתאום, כמעט כל אדם יכול להפוך ליוצר תוכן. וזה מדהים — אבל גם מורכב.
          </p>
        </header>

        <article class="surface surface--concept surface--neural">
          <h3 class="concept-title">
            <span class="meta-chip meta-chip--ember">KEY IDEA</span>
            האתגר החדש
          </h3>

          <div class="stratum" data-stratum="definition">
            <p>
              כאשר כולם יכולים ליצור תוכן בקלות, <strong>יש יותר תוכן, יותר רעש, יותר ספאם ויותר מידע מזויף.</strong>
            </p>
          </div>

          <div class="stratum" data-stratum="runtime">
            <span class="stratum__label">הערך האמיתי</span>
            <p>
              ולכן בעתיד הערך הגדול יהיה לא רק <em>ליצור תוכן</em> אלא: <strong>ליצור תוכן איכותי, אמין ובעל ערך אמיתי.</strong>
            </p>
          </div>
        </article>
      </section>

      <!-- ▓▓▓ ACT 13 · תובנה היסטורית ▓▓▓ -->
      <section
        id="act-13"
        class="scene scene--concept scene--feature"
        data-scene-mood="violet"
        data-scene-act="13"
        style="--feature-eyebrow:'התובנה ההיסטורית · HISTORICAL INSIGHT';"
      >
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🚀 Insight · תובנה עמוקה</span>
          <h2 class="scene-title">
            AI הוא <em>מכפיל כוח.</em>
          </h2>
        </header>

        <article class="surface surface--portal gold-rule">
          <span class="meta-chip meta-chip--warn">📸 כמו המצלמה לציור</span>
          <p>
            AI עושה לדיגיטל משהו דומה למה שהמצלמה עשתה לציור.<br>
            פעם רק מומחים יכלו ליצור. היום יותר אנשים יכולים <strong>להשתתף, ליצור, לבטא רעיונות ולבנות דברים.</strong><br>
            זה משנה את מאזן הכוחות בעולם כי ידע ויצירה נהיים נגישים הרבה יותר.
          </p>
        </article>

        <article class="surface surface--concept surface--neural" style="margin-top: 2rem;">
          <h3 class="concept-title">
            <span class="meta-chip meta-chip--ember">⚠️ IMPORTANT</span>
            מה AI לא מחליף
          </h3>

          <div class="stratum" data-stratum="intuition">
            <p>
              AI לא מחליף: <strong>מקוריות, חשיבה עמוקה, ניסיון חיים, יצירתיות אמיתית, והבנה אנושית.</strong><br>
              הוא בעיקר: <em>מכפיל כוח.</em>
            </p>
          </div>
        </article>
      </section>

      <!-- ▓▓▓ ACT 14 · Summary ▓▓▓ -->
      <section id="summary-holographic" class="scene scene--summary" data-scene-mood="ember" data-scene-act="14">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header scene-header--centered">
          <span class="meta-chip meta-chip--violet">🎓 Summary · סיכום הפרק</span>
          <h2 class="scene-title">
            מה שלמדנו <em>בפרק 8.1.</em>
          </h2>
        </header>

        <article class="surface surface--portal constellation-frame">
          <span class="meta-chip meta-chip--violet">🌌 Knowledge Summary · סיכום הידע</span>

          <ol class="constellation-list" aria-label="סיכום הפרק">
             <li class="constellation-list__item">
              <span class="constellation-list__num">01</span>
              <p class="constellation-list__text"><strong>איך AI משנה את העולם</strong> — זה שינוי תשתיתי שמשפיע על כל תחום בחיים שלנו.</p>
            </li>
            <li class="constellation-list__item">
              <span class="constellation-list__num">02</span>
              <p class="constellation-list__text"><strong>עבודה קוגניטיבית</strong> — בפעם הראשונה, טכנולוגיה מבצעת משימות שנחשבו "אנושיות בלבד" כמו כתיבה וחשיבה.</p>
            </li>
            <li class="constellation-list__item">
              <span class="constellation-list__num">03</span>
              <p class="constellation-list__text"><strong>השינוי בשוק העבודה</strong> — מקצועות לא נעלמים אלא משימות בתוכם משתנות, והערך עובר לחשיבה ואסטרטגיה.</p>
            </li>
            <li class="constellation-list__item">
              <span class="constellation-list__num">04</span>
              <p class="constellation-list__text"><strong>Human + AI Collaboration</strong> — השילוב של בני אדם ובינה מלאכותית הוא מודל העבודה החדש.</p>
            </li>
            <li class="constellation-list__item">
              <span class="constellation-list__num">05</span>
              <p class="constellation-list__text"><strong>למידה אקדמית ויצירת תוכן</strong> — הופכים למותאמים אישית ולנגישים לכולם, אך דורשים אחריות על האיכות והמקוריות.</p>
            </li>
          </ol>

          <p class="constellation-frame__caption" style="margin-top: 2rem; text-align: center; font-size: 1.1rem;">
            <strong>👇 התובנה הכי חשובה בכל המהפכה הזאת:</strong><br>
            העתיד כנראה לא שייך רק לאנשים שיודעים להשתמש ב-AI —<br>
            <em>אלא לאנשים שיודעים לחשוב, ליצור ולעבוד יחד איתו בצורה חכמה.</em>
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 15 · OWNERSHIP CHAMBER ▓▓▓ -->
      <section
        id="ownership-chamber"
        class="scene scene--ownership ownership-chamber"
        data-scene-mood="teal"
        data-scene-act="15"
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
          <p class="completion-seal__subtitle">חשיבה מתקדמת על AI · המסע הושלם</p>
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
            השיעור הוא חלק מהקורס "Claude 101" — Module 8 · Lesson 8.1 · חשיבה מתקדמת על AI.
          </p>
        </article>
      </section>
    </main>
`;

html = html.replace(/<main class="presentation-container">.*?<\/main>/s, main_content);

fs.writeFileSync('index.html', html, 'utf-8');

console.log("HTML updated successfully.");
