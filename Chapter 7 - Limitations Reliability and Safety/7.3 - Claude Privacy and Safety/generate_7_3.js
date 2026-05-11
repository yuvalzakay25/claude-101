const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf-8');

// 1. Update title and meta
html = html.replace(/<title>.*?<\/title>/s, '<title>פרק 7.3 — פרטיות ובטיחות בסיסית ב־Claude · Lesson 7.3 · Claude 101</title>');
html = html.replace(/<meta\s+name="description"\s+content=".*?"/s, '<meta name="description" content="פרק 7.3 — פרטיות ובטיחות בסיסית ב־Claude · Module 7 · Lesson 7.3 — מה אסור לשתף עם AI, ולמה AI Privacy Awareness כל כך חשוב."');

// 2. Update HUD Rail
const hud_html = `<header class="lesson-hud" data-hud-state="expanded" role="banner">
      <div class="hud-sigil" aria-label="זהות שיעור">
        <span class="hud-sigil__spark" aria-hidden="true"></span>
        <span class="hud-sigil__id">7.3</span>
        <span class="hud-sigil__course">Claude 101</span>
      </div>

      <nav class="hud-rail" aria-label="ניווט בין סצנות השיעור">
        <div class="hud-rail__track">
          <button class="hud-act" type="button" data-scene-act="0" data-state="current" aria-label="פתיחה">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">פתיחה</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="1" data-state="future" aria-label="סכנה פסיכולוגית">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">פסיכולוגיה</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="2" data-state="future" aria-label="מאחורי הקלעים">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">מאחורי הקלעים</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="3" data-state="future" aria-label="מה אסור לשתף">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">אסור לשתף</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="4" data-state="future" aria-label="סיסמאות">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">סיסמאות</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="5" data-state="future" aria-label="מידע פיננסי">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">פיננסי</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="6" data-state="future" aria-label="מידע רפואי">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">רפואי</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="7" data-state="future" aria-label="מידע מזהה">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">מידע מזהה</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="8" data-state="future" aria-label="Privacy Awareness">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">Awareness</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="9" data-state="future" aria-label="שיפור מודלים">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">שיפור מודלים</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="10" data-state="future" aria-label="מערכות AI">
            <span class="hud-act__beacon" aria-hidden="true"></span><span class="hud-act__label">מערכות שונות</span><span class="hud-act__underbeam" aria-hidden="true"></span>
          </button>
          <button class="hud-act" type="button" data-scene-act="11" data-state="future" aria-label="תובנה מקצועית">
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

// 3. Update floating words
html = html.split('>prompt<').join('>privacy<');
html = html.split('>context · window<').join('>security · first<');
html = html.split('>instruction · following<').join('>data · awareness<');
html = html.split('>prompt · engineering<').join('>no · sharing<');
html = html.split('>input → output<').join('>local → cloud<');
html = html.split('>claude.respond(prompt)<').join('>protect(credentials)<');
html = html.split('>clarity · precision<').join('>safe · limits<');
html = html.split('>v1.3<').join('>v7.3<');
html = html.split('>// instruct<').join('>// secure<');
html = html.split('>context<').join('>safety<');
html = html.split('>interpret()<').join('>encrypt()<');
html = html.split('>tone · style<').join('>api · keys<');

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
          <span class="meta-chip">Module 7 · Lesson 7.3</span>
          <span class="meta-chip meta-chip--ember">Claude 101 · פרק 7.3 · פרטיות ובטיחות בסיסית ב־Claude</span>
        </div>

        <h1 class="hero-title">
          <span class="word">פרק</span>
          <span class="word">7.3</span>
          <span class="word">—</span>
          <span class="word">פרטיות</span>
          <span class="word">ובטיחות</span>
          <span class="word">בסיסית</span>
        </h1>

        <p class="hero-subtitle">
          זה אולי אחד הנושאים <strong>הכי חשובים בכל עולם ה-AI המודרני.</strong>
          ולמה? כי ככל שמערכות כמו Claude נהיות <em>חכמות יותר, טבעיות יותר, ואנושיות יותר</em>, כך אנשים מתחילים לשתף איתן <strong>יותר מדי מידע.</strong>
        </p>

        <div class="hero-actions">
          <a class="portal portal--primary" href="#act-1">
            <span class="portal__label">להתחיל</span>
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

      <!-- ▓▓▓ ACT 1 · Psychological Danger ▓▓▓ -->
      <section
        id="act-1"
        class="scene scene--concept scene--feature"
        data-scene-mood="violet"
        data-scene-act="1"
        style="--feature-eyebrow:'הסכנה הפסיכולוגית · OPENING SCENE';"
      >
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🧠 7.3 · פסיכולוגיה</span>
          <h2 class="scene-title">
            שינוי מאוד עמוק <em>בהיסטוריה של טכנולוגיה.</em>
          </h2>
          <p class="scene-lede">
            פעם מחשבים היו קרים, טכניים, "מכונות". אבל Conversational AI יוצר משהו חדש: <strong>תחושת שיחה אנושית.</strong> וכאן מתחילה הסכנה הפסיכולוגית.
          </p>
        </header>

        <article class="surface surface--portal iron-law">
          <span class="meta-chip meta-chip--ember">📌 המנגנון הפסיכולוגי</span>

          <div class="iron-law__pair">
            <div class="iron-law__cell iron-law__cell--good">
              <span class="iron-law__verdict">האשליה</span>
              <span class="iron-law__arrow" aria-hidden="true">→</span>
              <span class="iron-law__result">Claude מגיב מהר, נשמע חכם, מדבר טבעי ונשמע אמפתי.</span>
            </div>
            <div class="iron-law__cell iron-law__cell--bad">
              <span class="iron-law__verdict">התוצאה במוח</span>
              <span class="iron-law__arrow" aria-hidden="true">→</span>
              <span class="iron-law__result">המוח האנושי מתחיל להרגיש: "זה מקום בטוח לדבר בו".</span>
            </div>
          </div>

          <p class="iron-law__caption">
            <strong>⚠️ אבל מקצועית חייבים לזכור:</strong> Claude הוא <em>מערכת טכנולוגית</em>, לא חבר אישי ולא כספת פרטית.
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 2 · Behind the Scenes ▓▓▓ -->
      <section id="act-2" class="scene scene--concept" data-scene-mood="ember" data-scene-act="2">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">⚙️ Concept 01 · מאחורי הקלעים</span>
          <h2 class="scene-title">
            מה באמת קורה <em>מאחורי הקלעים?</em>
          </h2>
          <p class="scene-lede">
            האשליה של "שיחה אישית" מסתירה את המציאות הטכנית. הנה מה שבאמת קורה לטקסט שלך.
          </p>
        </header>

        <article class="surface surface--concept surface--neural">
          <h3 class="concept-title">
            <span class="meta-chip meta-chip--ember">KEY IDEA</span>
            שרשרת המידע
          </h3>

          <div class="stratum" data-stratum="definition">
            <span class="stratum__label">התהליך האמיתי</span>
            <p>
              כאשר אתה שולח הודעה ל-Claude:<br>
              <strong>1. המידע עובר לשרתים.</strong><br>
              <strong>2. המערכת מעבדת את הטקסט.</strong><br>
              <strong>3. התוכן מנותח על ידי המודל.</strong><br>
              <strong>4. לעיתים נשמר לפי מדיניות השירות והגדרות הפרטיות.</strong>
            </p>
          </div>

          <div class="stratum" data-stratum="runtime">
            <span class="stratum__label">🤯 המשמעות החשובה</span>
            <p>
              כל מידע שאתה שולח צריך להיות מידע שאתה <strong>מרגיש בנוח לחשוף למערכת טכנולוגית.</strong>
            </p>
          </div>
        </article>
      </section>

      <!-- ▓▓▓ ACT 3 · What NOT to share ▓▓▓ -->
      <section
        id="act-3"
        class="scene scene--concept scene--feature"
        data-scene-mood="teal"
        data-scene-act="3"
        style="--feature-eyebrow:'החוקים · THE RULES';"
      >
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🚨 VISUAL MOMENT · מה אסור לשתף</span>
          <h2 class="scene-title">
            מה <em>אסור</em> לשתף עם AI?
          </h2>
          <p class="scene-lede">
            וזה חלק קריטי במודעות דיגיטלית מודרנית. ישנם סוגים של מידע שלעולם, בשום מצב, <strong>אסור להזין לתוך מערכות שיחה.</strong>
          </p>
        </header>
      </section>

      <!-- ▓▓▓ ACT 4 · Passwords ▓▓▓ -->
      <section id="act-4" class="scene scene--concept" data-scene-mood="ember" data-scene-act="4">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🔑 Rule 01 · סיסמאות וקודים</span>
          <h2 class="scene-title">
            לעולם לא לשתף <em>סיסמאות וקודי גישה.</em>
          </h2>
        </header>

        <article class="surface surface--portal mirror-statement">
          <span class="mirror-statement__icon" aria-hidden="true">
            <svg class="icon icon--xl" style="color:rgba(255,180,150,0.95);"><use href="#icon-x"/></svg>
          </span>
          <h3 class="mirror-statement__title">מה נכלל בקטגוריה זו:</h3>
          <ul class="mirror-statement__list">
            <li><strong>❌ סיסמאות</strong></li>
            <li><strong>❌ קודי OTP</strong></li>
            <li><strong>❌ Recovery Codes</strong></li>
            <li><strong>❌ Authentication Tokens</strong></li>
            <li><strong>❌ API Keys פרטיים</strong></li>
          </ul>
          <p class="mirror-statement__final">
            <strong>למה זה כל כך מסוכן?</strong> כי סיסמה היא מפתח גישה לזהות הדיגיטלית שלך. ברגע שמידע כזה נחשף, עלולה להיות גישה למיילים, חשבונות, כספים, שירותים אישיים ומידע פרטי.
          </p>
        </article>

        <article class="surface surface--portal gold-rule">
          <span class="meta-chip meta-chip--warn">📌 טעות של מתחילים</span>
          <p>
            הרבה מתחילים אומרים: <em>"ה-API שלי לא עובד, תבדוק מה הבעיה"</em> ומדביקים API Key אמיתי, Token אמיתי או Credentials אמיתיים.<br>
            <strong>זה הרגל מסוכן מאוד.</strong> גם אם המערכת מאובטחת — אסור להתרגל לשתף Credentials.
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 5 · Financial ▓▓▓ -->
      <section id="act-5" class="scene scene--concept" data-scene-mood="violet" data-scene-act="5">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">💳 Rule 02 · מידע פיננסי</span>
          <h2 class="scene-title">
            לעולם לא לשתף <em>מידע פיננסי וחשבונות בנק.</em>
          </h2>
        </header>

        <article class="surface surface--portal mirror-statement">
          <span class="mirror-statement__icon" aria-hidden="true">
            <svg class="icon icon--xl" style="color:rgba(180,150,255,0.95);"><use href="#icon-x"/></svg>
          </span>
          <h3 class="mirror-statement__title">מה נכלל בקטגוריה זו:</h3>
          <ul class="mirror-statement__list">
            <li><strong>❌ מספרי כרטיסי אשראי</strong></li>
            <li><strong>❌ CVV</strong></li>
            <li><strong>❌ מספרי חשבון</strong></li>
            <li><strong>❌ פרטי התחברות לבנק</strong></li>
            <li><strong>❌ מסמכים פיננסיים רגישים</strong></li>
          </ul>
          <p class="mirror-statement__final">
            <strong>למה?</strong> כי מידע פיננסי הוא מהמידע הכי רגיש בעולם הדיגיטלי.
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 6 · Medical ▓▓▓ -->
      <section id="act-6" class="scene scene--concept" data-scene-mood="teal" data-scene-act="6">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🏥 Rule 03 · מידע רפואי</span>
          <h2 class="scene-title">
            מידע <em>רפואי רגיש.</em>
          </h2>
          <p class="scene-lede">
            וזה נושא חשוב מאוד בעידן ה-AI. AI יכול לעזור להסביר מידע רפואי <strong>כללי</strong>, אבל יש גבול ברור למה שראוי לשתף.
          </p>
        </header>

        <article class="surface surface--portal mirror-statement">
          <span class="mirror-statement__icon" aria-hidden="true">
            <svg class="icon icon--xl" style="color:rgba(100,200,200,0.95);"><use href="#icon-alert"/></svg>
          </span>
          <h3 class="mirror-statement__title">לא מומלץ לשתף:</h3>
          <ul class="mirror-statement__list">
            <li><strong>❌ אבחונים אישיים רגישים</strong></li>
            <li><strong>❌ מסמכים רפואיים מלאים</strong></li>
            <li><strong>❌ מידע רפואי מזהה</strong></li>
            <li><strong>❌ פרטים אינטימיים רגישים</strong></li>
          </ul>
          <p class="mirror-statement__final">
            <strong>למה?</strong> כי מידע רפואי כולל פרטיות עמוקה, מידע אישי מאוד, ולעיתים <em>השלכות משפטיות וביטוחיות.</em>
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 7 · PII ▓▓▓ -->
      <section id="act-7" class="scene scene--concept" data-scene-mood="ember" data-scene-act="7">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">📄 Rule 04 · מידע מזהה</span>
          <h2 class="scene-title">
            מידע <em>אישי מזהה.</em>
          </h2>
        </header>

        <article class="surface surface--portal mirror-statement">
          <span class="mirror-statement__icon" aria-hidden="true">
            <svg class="icon icon--xl" style="color:rgba(255,180,150,0.95);"><use href="#icon-shield"/></svg>
          </span>
          <h3 class="mirror-statement__title">לדוגמה:</h3>
          <ul class="mirror-statement__list">
            <li><strong>❌ תעודת זהות</strong></li>
            <li><strong>❌ דרכון</strong></li>
            <li><strong>❌ כתובת מלאה</strong></li>
            <li><strong>❌ מספר טלפון פרטי</strong></li>
            <li><strong>❌ מסמכים רשמיים רגישים</strong></li>
          </ul>
        </article>
      </section>

      <!-- ▓▓▓ ACT 8 · AI Privacy Awareness ▓▓▓ -->
      <section
        id="act-8"
        class="scene scene--concept scene--feature"
        data-scene-mood="violet"
        data-scene-act="8"
        style="--feature-eyebrow:'מושג ליבה · CORE CONCEPT';"
      >
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🛡️ Concept 02 · AI Privacy Awareness</span>
          <h2 class="scene-title">
            ההרגל <em>החדש.</em>
          </h2>
          <p class="scene-lede">
            Claude נשמע טבעי, רגוע ואנושי. אבל בסוף — <strong>זאת עדיין מערכת מחשוב בענן.</strong>
          </p>
        </header>

        <article class="surface surface--concept surface--neural">
          <h3 class="concept-title">
            <span class="meta-chip meta-chip--ember">KEY IDEA</span>
            AI Privacy Awareness
          </h3>

          <div class="stratum" data-stratum="definition">
            <span class="stratum__label">ההגדרה</span>
            <p>
              <strong>מודעות לפרטיות בעולם ה-AI.</strong> להבין איזה מידע בטוח לשתף, איזה מידע רגיש, ומה ההשלכות של שיתוף מידע.
            </p>
          </div>

          <div class="stratum" data-stratum="intuition">
            <span class="stratum__label">הפרדיגמה החדשה</span>
            <p>
              בעולם הישן של האינטרנט, אנשים היו צריכים ללמוד לא ללחוץ על לינקים חשודים ולא למסור סיסמאות.<br>
              <strong>בעולם החדש של AI צריך ללמוד גם:</strong> לא לשתף מידע רגיש <em>רק בגלל שהמערכת מרגישה "אנושית"</em>.
            </p>
          </div>
        </article>
      </section>

      <!-- ▓▓▓ ACT 9 · Model Training ▓▓▓ -->
      <section id="act-9" class="scene scene--concept" data-scene-mood="ember" data-scene-act="9">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">🧠 Concept 03 · שיפור מודלים</span>
          <h2 class="scene-title">
            איך המידע עשוי לשמש ל־<em>שיפור מודלים?</em>
          </h2>
          <p class="scene-lede">
            הבנה מקצועית של איך הנתונים שלך משרתים את חברות ה-AI.
          </p>
        </header>

        <article class="surface surface--hologram tone-grid" aria-label="איך מודלים משתפרים">
          <header class="verb-matrix__header">
            <span class="meta-chip meta-chip--ember">📈 The Process · תהליך השיפור</span>
            <h3 class="verb-matrix__title">איך חברות AI משפרות מודלים:</h3>
          </header>
          <ol class="tone-grid__items">
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-cycle"/></svg></span>
              <h4 class="tone-card__title">Training</h4>
              <p class="tone-card__effect">אימון מחדש של המודל על נתונים מגוונים.</p>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-chat"/></svg></span>
              <h4 class="tone-card__title">Feedback</h4>
              <p class="tone-card__effect">למידה מהתגובות והתיקונים של המשתמשים.</p>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-document"/></svg></span>
              <h4 class="tone-card__title">Data Analysis</h4>
              <p class="tone-card__effect">ניתוח דפוסים ומידע בתוך השיחות.</p>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-search"/></svg></span>
              <h4 class="tone-card__title">זיהוי Patterns</h4>
              <p class="tone-card__effect">איתור תבניות שימוש וצרכים חוזרים.</p>
            </li>
            <li class="tone-card">
              <span class="tone-card__icon" aria-hidden="true"><svg class="icon"><use href="#icon-target"/></svg></span>
              <h4 class="tone-card__title">הערכת ביצועים</h4>
              <p class="tone-card__effect">בדיקה האם המודל ענה נכון למשתמש.</p>
            </li>
          </ol>
        </article>
      </section>

      <!-- ▓▓▓ ACT 10 · Policies ▓▓▓ -->
      <section id="act-10" class="scene scene--concept" data-scene-mood="teal" data-scene-act="10">
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">⚙️ Concept 04 · מדיניות שירות</span>
          <h2 class="scene-title">
            לא כל שירות AI <em>עובד באותה צורה.</em>
          </h2>
          <p class="scene-lede">
            בחלק מהמערכות, מידע משיחות עשוי לשמש לשיפור ואימון מודלים בהתאם להגדרות פרטיות, למדיניות החברה ולסוג החשבון.
          </p>
        </header>

        <article class="surface surface--portal iron-law">
          <span class="meta-chip meta-chip--ember">📌 אחריות מקצועית</span>

          <p class="iron-law__caption">
            <strong>יש מערכות שבהן:</strong><br>
            ✅ אפשר לכבות שימוש בנתונים<br>
            ✅ יש Data Controls<br>
            ✅ יש מצב פרטי<br>
            ✅ יש Enterprise Privacy<br>
            ✅ יש מדיניות שונה לחשבונות ארגוניים
          </p>
          <div class="iron-law__divider" style="margin: 2rem 0; border-top: 1px dashed rgba(255,255,255,0.1);"></div>
          <p class="iron-law__caption">
            <strong>ולכן משתמשים מקצועיים תמיד:</strong> קוראים מדיניות פרטיות, מבינים איך הנתונים מטופלים, בודקים הגדרות Data Usage, ונזהרים עם מידע רגיש.
          </p>
        </article>
      </section>

      <!-- ▓▓▓ ACT 11 · Professional Insight ▓▓▓ -->
      <section
        id="act-11"
        class="scene scene--concept scene--feature"
        data-scene-mood="ember"
        data-scene-act="11"
        style="--feature-eyebrow:'תובנה מרכזית · CORE INSIGHT';"
      >
        <div class="scene-bg-glow" aria-hidden="true"></div>

        <header class="scene-header">
          <span class="meta-chip">💡 Insight · תובנה מקצועית</span>
          <h2 class="scene-title">
            מיומנות ה־AI של <em>העתיד.</em>
          </h2>
        </header>

        <article class="surface surface--portal gold-rule">
          <span class="meta-chip meta-chip--warn">🚀 התובנה הגדולה של הפרק</span>
          <p>
            היכולת לעבוד נכון עם AI בעתיד לא תהיה רק <strong>Prompt Engineering</strong> אלא גם <strong>Data Awareness</strong>.
          </p>
          <p>
            ככל שמערכות AI נהיות טבעיות יותר, חכמות יותר ואנושיות יותר — כך האחריות של המשתמש לשמור על פרטיות <strong>נהיית חשובה יותר</strong>.
          </p>
        </article>

        <article class="surface surface--concept surface--neural" style="margin-top: 2rem;">
          <h3 class="concept-title">
            <span class="meta-chip meta-chip--ember">⚠️ IMPORTANT</span>
            מה שמטעה אותנו
          </h3>

          <div class="stratum" data-stratum="intuition">
            <p>
              AI מודרני נשמע אישי, נשמע חכם ונשמע אמפתי, והמוח האנושי מתחיל <strong>להוריד מגננות.</strong><br>
              אבל Claude <strong>לא</strong> "שומר סוד" כמו בן אדם, הוא <strong>לא</strong> "מבין פרטיות" כמו אדם, והוא <strong>לא</strong> "מרגיש אחריות אישית".<br>
              הוא: <em>מערכת טכנולוגית שמעבדת מידע.</em>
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
            מה שלמדנו <em>בפרק 7.3.</em>
          </h2>
        </header>

        <article class="surface surface--portal constellation-frame">
          <span class="meta-chip meta-chip--violet">🌌 Knowledge Summary · סיכום הידע</span>

          <ol class="constellation-list" aria-label="סיכום הפרק">
             <li class="constellation-list__item">
              <span class="constellation-list__num">01</span>
              <p class="constellation-list__text"><strong>מה אסור לשתף עם AI</strong> — מידע רגיש מקטגוריות שונות שאסור להזין למערכות מחשוב בענן.</p>
            </li>
            <li class="constellation-list__item">
              <span class="constellation-list__num">02</span>
              <p class="constellation-list__text"><strong>סיסמאות ו-API Keys רגישים</strong> — הם מפתחות הזהות הדיגיטלית שלך, ואסור לשתף אותם גם לצורך "בדיקת באגים".</p>
            </li>
            <li class="constellation-list__item">
              <span class="constellation-list__num">03</span>
              <p class="constellation-list__text"><strong>מידע פיננסי ורפואי</strong> — דורש זהירות עצומה כי ההשלכות של חשיפתו הן משפטיות, אישיות וביטוחיות.</p>
            </li>
            <li class="constellation-list__item">
              <span class="constellation-list__num">04</span>
              <p class="constellation-list__text"><strong>שיפור מודלים</strong> — איך המידע שלך עשוי לשמש לאימון מודלים, ולמה חובה לבדוק את הגדרות ה-Data Usage.</p>
            </li>
            <li class="constellation-list__item">
              <span class="constellation-list__num">05</span>
              <p class="constellation-list__text"><strong>AI Privacy Awareness</strong> — המיומנות להבין איזה מידע בטוח לשתף עם AI, ולזהות את האשליה הפסיכולוגית של שיחה טבעית.</p>
            </li>
          </ol>

          <p class="constellation-frame__caption" style="margin-top: 2rem; text-align: center; font-size: 1.1rem;">
            <strong>👇 והנה התובנה הכי חשובה בעידן ה-AI:</strong><br>
            הסכנה הכי גדולה בפרטיות מול AI היא לא רק דליפת מידע — <em>אלא התחושה המטעה שמדובר ב"שיחה פרטית רגילה".</em>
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
          <p class="completion-seal__subtitle">פרטיות ובטיחות · המסע הושלם</p>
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
            השיעור הוא חלק מהקורס "Claude 101" — Module 7 · Lesson 7.3 · פרטיות ובטיחות.
          </p>
        </article>
      </section>
    </main>
`;

html = html.replace(/<main class="presentation-container">.*?<\/main>/s, main_content);

fs.writeFileSync('index.html', html, 'utf-8');

console.log("HTML generated successfully.");
