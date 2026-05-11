const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf-8');

// 1. Update title and meta
html = html.replace(/<title>.*?<\/title>/s, '<title>פרק 8.3 — העתיד של AI Assistants · Lesson 8.3 · Claude 101</title>');
html = html.replace(/<meta\s+name="description"\s+content=".*?"/s, '<meta name="description" content="פרק 8.3 — העתיד של AI Assistants · המעבר מצ\'אט ל-Agents וליצירת שכבת AI אישית."');

// 2. Update HUD Rail
const hud_html = `<header class="lesson-hud" data-hud-state="expanded" role="banner">
      <div class="hud-sigil" aria-label="זהות שיעור">
        <span class="hud-sigil__spark" aria-hidden="true"></span>
        <span class="hud-sigil__id">8.3</span>
        <span class="hud-sigil__course">Claude 101</span>
      </div>

      <nav class="hud-rail" aria-label="ניווט בין סצנות השיעור">
        <div class="hud-rail__track">
          <button class="hud-act" type="button" data-scene-act="0" data-state="current" aria-label="פתיחה">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">פתיחה</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="1" data-state="future" aria-label="רק ההתחלה">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">ההתחלה</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="2" data-state="future" aria-label="Agents">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">Agents</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="3" data-state="future" aria-label="דוגמאות">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">דוגמאות</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="4" data-state="future" aria-label="שינוי המודל">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">השינוי</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="5" data-state="future" aria-label="אחריות">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">אחריות</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="6" data-state="future" aria-label="שכבה אישית">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">שכבה אישית</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="7" data-state="future" aria-label="Workflow">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">Workflow</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="8" data-state="future" aria-label="אתגרים">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">אתגרים</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="9" data-state="future" aria-label="מערכת יחסים">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">מערכת יחסים</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="10" data-state="future" aria-label="סיכום">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">סיכום</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="11" data-state="future" aria-label="חתימה">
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
      <section id="hero-scene" class="scene scene--hero" data-scene-mood="violet" data-scene-act="0">
        <div class="hero-atmosphere" aria-hidden="true">
          <div class="hero-glow hero-glow--ember"></div>
          <div class="hero-glow hero-glow--violet"></div>
          <div class="hero-orbital-ring"></div>
        </div>

        <div class="hero-meta">
          <span class="meta-chip">Module 8 · Lesson 8.3</span>
          <span class="meta-chip meta-chip--ember">Claude 101 · פרק 8.3</span>
        </div>

        <h1 class="hero-title">
          <span class="word">העתיד</span>
          <span class="word">של</span>
          <span class="word">AI</span>
          <span class="word">Assistants</span>
        </h1>

        <p class="hero-subtitle">
          עד עכשיו למדנו מה Claude יודע לעשות היום. <strong>אבל לאן כל זה הולך?</strong> זה אחד הנושאים הכי מרתקים בעולם הטכנולוגיה כרגע.
        </p>

        <div class="hero-actions">
          <a class="portal portal--primary" href="#act-1">
            <span class="portal__label">להציץ לעתיד</span>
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

      <!-- ▓▓▓ ACT 1 · השלב הראשון ▓▓▓ -->
      <section
        id="act-1"
        class="scene scene--concept scene--feature"
        data-scene-mood="ember"
        data-scene-act="1"
        style="--feature-eyebrow:'נקודת מבט · PERSPECTIVE';"
      >
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🧠 תובנה חשובה</span>
          <h2 class="scene-title">
            זה רק <em>השלב הראשון.</em>
          </h2>
          <p class="scene-lede">
            רוב האנשים מסתכלים על AI היום כמו "צ'אט חכם". אבל הרבה חוקרים וחברות טכנולוגיה רואים בזה הרבה מעבר לכך.
          </p>
        </header>

        <article class="surface surface--concept surface--neural">
          <h3 class="concept-title">
            <span class="meta-chip meta-chip--ember">השוואה היסטורית</span>
            איפה אנחנו נמצאים?
          </h3>

          <div class="stratum" data-stratum="definition">
            <p>
              מה שאנחנו רואים היום כנראה דומה מאוד ל:<br>
              <strong>האינטרנט בתחילת שנות ה־90</strong><br>
              <strong>הסמארטפונים בתחילת הדרך</strong><br>
              <strong>המחשבים הראשונים</strong>
            </p>
          </div>
          
          <div class="stratum" data-stratum="intuition">
            <span class="stratum__label">הכיוון העתידי עמוק יותר</span>
            <p>לא רק AI שעונה. אלא: <strong>AI שפועל.</strong></p>
          </div>
        </article>
      </section>

      <!-- ▓▓▓ ACT 2 · Agents ▓▓▓ -->
      <section id="act-2" class="scene scene--concept" data-scene-mood="teal" data-scene-act="2">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🤖 Core Concept</span>
          <h2 class="scene-title">
            מושג ה־<em>Agents.</em>
          </h2>
          <p class="scene-lede">
            וזה אחד המושגים הכי חשובים בעולם ה-AI המודרני.
          </p>
        </header>

        <article class="surface surface--portal iron-law">
          <span class="meta-chip meta-chip--violet">📌 מה זה Agent?</span>
          <div class="iron-law__pair" style="flex-direction: column; gap: 1rem;">
            <div class="iron-law__cell iron-law__cell--bad">
              <span class="iron-law__verdict">היום (Information Tool)</span>
              <span class="iron-law__result">"הנה איך להזמין טיסה" — ה-AI רק מסביר.</span>
            </div>
            <div class="iron-law__cell iron-law__cell--good">
              <span class="iron-law__verdict">בעתיד (Action System)</span>
              <span class="iron-law__result">לחפש טיסות, להשוות מחירים, למלא טפסים, לבצע הזמנה — <strong>ה-AI מבצע פעולות.</strong></span>
            </div>
          </div>
        </article>
      </section>

      <!-- ▓▓▓ ACT 3 · דוגמאות ▓▓▓ -->
      <section
        id="act-3"
        class="scene scene--concept scene--feature"
        data-scene-mood="violet"
        data-scene-act="3"
        style="--feature-eyebrow:'העתיד בפעולה · EXAMPLES';"
      >
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">💡 עולם חדש</span>
          <h2 class="scene-title">
            דוגמאות ל-<em>Agents עתידיים.</em>
          </h2>
        </header>

        <article class="surface surface--hologram tone-grid" aria-label="Agents עתידיים">
          <ol class="tone-grid__items" style="grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));">
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-cycle"/></svg></span>
              <h4 class="tone-card__title">📅 Assistant אישי</h4>
              <p style="font-size: 0.9rem; color: var(--text-secondary);">מנהל יומן, קובע פגישות, מזיז משימות, מתאם מול אנשים ומזכיר דברים חשובים.</p>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-bolt"/></svg></span>
              <h4 class="tone-card__title">💻 למפתחים</h4>
              <p style="font-size: 0.9rem; color: var(--text-secondary);">כותב קוד, מריץ Tests, עושה Debugging, פותח Pull Requests ומעדכן Documentation.</p>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-target"/></svg></span>
              <h4 class="tone-card__title">🛒 לקניות</h4>
              <p style="font-size: 0.9rem; color: var(--text-secondary);">משווה מוצרים, עוקב אחרי מחירים, מבצע הזמנות ובודק משלוחים.</p>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-layers"/></svg></span>
              <h4 class="tone-card__title">📊 לעסקים</h4>
              <p style="font-size: 0.9rem; color: var(--text-secondary);">מכין דוחות, מנתח נתונים, עוקב אחרי KPI ושולח סיכומים אוטומטיים.</p>
            </li>
          </ol>
          <p class="constellation-frame__caption" style="margin-top: 1.5rem; text-align: center;">
            זה נשמע כמו מדע בדיוני, אבל <strong>חלק מהדברים האלה כבר מתחילים להופיע היום.</strong>
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 4 · שינוי המודל ▓▓▓ -->
      <section id="act-4" class="scene scene--concept" data-scene-mood="ember" data-scene-act="4">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🚀 המהפכה</span>
          <h2 class="scene-title">
            למה זה כל כך <em>מהפכני?</em>
          </h2>
        </header>

        <article class="surface surface--concept surface--neural">
          <h3 class="concept-title">
            <span class="meta-chip meta-chip--ember">KEY IDEA</span>
            מעבר למערכות חצי-עצמאיות
          </h3>

          <div class="stratum" data-stratum="definition">
            <p>
              עד עכשיו, רוב התוכנות היו <strong>Passive Tools</strong> (כלים פסיביים): אתה לוחץ, אתה מפעיל, אתה שולט בכל שלב.
            </p>
          </div>

          <div class="stratum" data-stratum="runtime">
            <span class="stratum__label">Agents משנים את המודל</span>
            <p>
              הם מתחילים להיות <strong>Semi-Autonomous Systems</strong> — מערכות שמבצעות משימות בצורה חלקית־עצמאית.
            </p>
          </div>
        </article>
      </section>

      <!-- ▓▓▓ ACT 5 · אחריות ▓▓▓ -->
      <section id="act-5" class="scene scene--concept" data-scene-mood="teal" data-scene-act="5">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">⚠️ אזהרה קריטית</span>
          <h2 class="scene-title">
            יותר כוח = <em>יותר אחריות.</em>
          </h2>
        </header>

        <article class="surface surface--portal gold-rule">
          <p style="margin-bottom: 1rem;">
            ברגע ש-AI לא רק "מדבר" אלא לוחץ, שולח, קונה ומפעיל מערכות — <strong>טעויות נהיות הרבה יותר משמעותיות.</strong>
          </p>
          <p>
            דמיין מצב שבו Agent שולח מייל לא נכון, מוחק מידע, מבצע פעולה שגויה או מזמין משהו בטעות.<br>
            ולכן העתיד תלוי מאוד ב: <strong>בטיחות, הרשאות, פיקוח אנושי, בקרה ואמינות.</strong>
          </p>
          <hr style="border-color: rgba(255,255,255,0.1); margin: 1.5rem 0;">
          <p style="text-align: center; font-size: 1.2rem; color: var(--color-ember-warm);">
            העתיד כנראה לא יהיה AI אוטונומי לגמרי, אלא: <strong>Human-supervised AI</strong>.
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 6 · שכבה אישית ▓▓▓ -->
      <section
        id="act-6"
        class="scene scene--concept scene--feature"
        data-scene-mood="violet"
        data-scene-act="6"
        style="--feature-eyebrow:'עתיד העבודה · WORKSPACE OF THE FUTURE';"
      >
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🌍 חיבוריות מלאה</span>
          <h2 class="scene-title">
            שכבת ה-AI <em>האישית שלך.</em>
          </h2>
        </header>

        <article class="surface surface--concept surface--neural">
          <h3 class="concept-title">
            <span class="meta-chip meta-chip--violet">Personal AI Layer</span>
            העומס מול הפתרון
          </h3>

          <div class="stratum" data-stratum="definition">
            <span class="stratum__label">היום</span>
            <p>
              עובדים עם אפליקציות, טאבים ומערכות נפרדות. המוח צריך לזכור, לארגן ולחפש — מה שיוצר <strong>עומס קוגניטיבי עצום</strong>.
            </p>
          </div>

          <div class="stratum" data-stratum="intuition">
            <span class="stratum__label">בעתיד</span>
            <p>
              לכל אדם תהיה <strong>Personal AI Layer</strong>: שכבת AI שמכירה את הפרויקטים, זוכרת העדפות, מנהלת Workflow, ומסכמת פגישות כמלווה אישי.
            </p>
          </div>
        </article>
      </section>

      <!-- ▓▓▓ ACT 7 · Workflow ▓▓▓ -->
      <section id="act-7" class="scene scene--concept" data-scene-mood="ember" data-scene-act="7">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">📅 דוגמה מעשית</span>
          <h2 class="scene-title">
            איך ייראה <em>יום עבודה עתידי?</em>
          </h2>
        </header>

        <article class="surface surface--hologram tone-grid" aria-label="יום עבודה עתידי">
          <ol class="tone-grid__items" style="grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));">
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true">☀️</span>
              <h4 class="tone-card__title">בבוקר</h4>
              <p style="font-size: 0.9rem; color: var(--text-secondary);">מסכם מיילים חשובים, פגישות, משימות דחופות ועדכונים מהצוות.</p>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true">💻</span>
              <h4 class="tone-card__title">במהלך היום</h4>
              <p style="font-size: 0.9rem; color: var(--text-secondary);">עוזר בקוד, מזהה בעיות, מציע רעיונות ומארגן משימות בזמן אמת.</p>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true">📊</span>
              <h4 class="tone-card__title">בפגישות</h4>
              <p style="font-size: 0.9rem; color: var(--text-secondary);">מתמלל, מסכם, מוציא Action Items ובונה הודעות מעקב (Follow-ups).</p>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true">🌙</span>
              <h4 class="tone-card__title">בסוף היום</h4>
              <p style="font-size: 0.9rem; color: var(--text-secondary);">מארגן נתונים למחר, מזהה צווארי בקבוק ומציע שיפורים להמשך.</p>
            </li>
          </ol>
          <p class="constellation-frame__caption" style="margin-top: 1.5rem; text-align: center;">
            פעם מחשבים היו כלים שמשתמשים בהם. בעתיד, <strong>AI יהפוך לשותף עבודה דיגיטלי רציף.</strong>
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 8 · אתגרים ▓▓▓ -->
      <section id="act-8" class="scene scene--concept" data-scene-mood="teal" data-scene-act="8">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">⚠️ האתגרים</span>
          <h2 class="scene-title">
            הצד <em>השני.</em>
          </h2>
          <p class="scene-lede">
            ככל שה-AI נהיה אישי יותר, מחובר יותר ומעורב יותר — עולות שאלות ענק.
          </p>
        </header>

        <article class="surface surface--portal mirror-statement">
          <span class="mirror-statement__icon" aria-hidden="true">
            <svg class="icon icon--xl" style="color:rgba(100,200,200,0.95);"><use href="#icon-brain"/></svg>
          </span>
          <h3 class="mirror-statement__title">שאלות שעלינו לפתור:</h3>
          <ul class="mirror-statement__list">
            <li><strong>פרטיות</strong> (מי רואה את המידע שלנו?)</li>
            <li><strong>שליטה ותלות</strong> (האם נהפוך לתלויים מדי?)</li>
            <li><strong>אבטחה ואמינות</strong> (מה קורה כשיש פרצה?)</li>
            <li><strong>השפעה על בני אדם</strong> (איך זה ישנה את החברה?)</li>
          </ul>
        </article>
      </section>

      <!-- ▓▓▓ ACT 9 · מערכת יחסים ▓▓▓ -->
      <section
        id="act-9"
        class="scene scene--concept scene--feature"
        data-scene-mood="violet"
        data-scene-act="9"
        style="--feature-eyebrow:'האתגר האמיתי · THE REAL CHALLENGE';"
      >
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🧠 חשיבה עמוקה</span>
          <h2 class="scene-title">
            האתגר הגדול של העתיד הוא לבנות <em>מערכת יחסים בריאה.</em>
          </h2>
        </header>

        <article class="surface surface--concept surface--neural">
          <div class="stratum" data-stratum="definition">
            <p>
              זה הרבה יותר מורכב מטכנולוגיה (לבנות AI חזק יותר), כי זה נוגע בעבודה, פסיכולוגיה, חברה, חינוך, כלכלה ואתיקה.
            </p>
            <p style="margin-top: 1rem; color: var(--color-ember-warm);">
              <strong>התובנה הגדולה של הפרק:</strong><br>
              העתיד של AI Assistants לא יהיה רק "צ'אט חכם", אלא מערכות שמבינות, מארגנות ומבצעות משימות כחלק מהחיים הדיגיטליים שלנו.
            </p>
          </div>
        </article>
      </section>

      <!-- ▓▓▓ ACT 10 · Summary ▓▓▓ -->
      <section id="summary-holographic" class="scene scene--summary" data-scene-mood="ember" data-scene-act="10">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header scene-header--centered">
          <span class="meta-chip meta-chip--violet">🎓 Summary · סיכום הפרק</span>
          <h2 class="scene-title">
            מה שלמדנו <em>בפרק 8.3.</em>
          </h2>
        </header>

        <article class="surface surface--portal constellation-frame">
          <span class="meta-chip meta-chip--violet">🌌 Knowledge Summary · סיכום הידע</span>

          <ol class="constellation-list" aria-label="סיכום הפרק">
             <li class="constellation-list__item">
              <span class="constellation-list__num">01</span>
              <p class="constellation-list__text"><strong>AI Agents</strong> — המעבר מכלים פסיביים (מידע בלבד) למערכות חצי-עצמאיות שמבצעות פעולות במקומנו.</p>
            </li>
            <li class="constellation-list__item">
              <span class="constellation-list__num">02</span>
              <p class="constellation-list__text"><strong>שינוי המודל</strong> — Assistant שיכול להזמין טיסות, לכתוב קוד עצמאית, לנהל יומנים ולהכין דוחות עסקיים.</p>
            </li>
            <li class="constellation-list__item">
              <span class="constellation-list__num">03</span>
              <p class="constellation-list__text"><strong>Personal AI Layer</strong> — שכבת AI אישית המלווה אותנו לאורך כל יום העבודה, מהבוקר ועד סיכום הערב, כדי להפחית עומס קוגניטיבי.</p>
            </li>
            <li class="constellation-list__item">
              <span class="constellation-list__num">04</span>
              <p class="constellation-list__text"><strong>Human Supervision</strong> — ככל שהכוח גדל, כך עולה הצורך בפיקוח אנושי ובקרה למניעת טעויות הרסניות.</p>
            </li>
            <li class="constellation-list__item">
              <span class="constellation-list__num">05</span>
              <p class="constellation-list__text"><strong>האתגר הגדול</strong> — בניית מערכת יחסים בריאה בין בני אדם למכונות השומרת על פרטיות, אבטחה ושליטה.</p>
            </li>
          </ol>

          <p class="constellation-frame__caption" style="margin-top: 2rem; text-align: center; font-size: 1.1rem;">
            <strong>👇 התובנה הכי חשובה בכל המהפכה הזאת:</strong><br>
            העתיד כנראה לא שייך ל-AI שעובד לבד —<br>
            <em>אלא לבני אדם שיודעים לעבוד יחד עם מערכות AI חכמות בצורה נכונה.</em>
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 11 · OWNERSHIP CHAMBER ▓▓▓ -->
      <section
        id="ownership-chamber"
        class="scene scene--ownership ownership-chamber"
        data-scene-mood="teal"
        data-scene-act="11"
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
          <p class="completion-seal__subtitle">העתיד של AI Assistants · המסע הושלם</p>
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
            השיעור הוא חלק מהקורס "Claude 101" — Module 8 · Lesson 8.3 · העתיד של AI Assistants.
          </p>
        </article>
      </section>
    </main>
`;

html = html.replace(/<main class="presentation-container">.*?<\/main>/s, main_content);

fs.writeFileSync('index.html', html, 'utf-8');

console.log("HTML generated successfully.");
