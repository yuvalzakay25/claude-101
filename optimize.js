const fs = require('fs');
const path = require('path');


function fixSharedCore() {
    const cssPath = path.join(__dirname, 'claude-shared-core.css');
    let css = fs.readFileSync(cssPath, 'utf8');
    
    // Replace backdrop-filter without duplication
    css = css.replace(/backdrop-filter:\s*([^;]+);\s*-webkit-backdrop-filter:\s*([^;]+);/g, (match, p1, p2) => {
        // if already has will-change: transform, don't add
        return `backdrop-filter: ${p1};\n  -webkit-backdrop-filter: ${p2};\n  will-change: transform, backdrop-filter;\n  transform: translateZ(0);`;
    });
    
    // remove duplicates if we ran it multiple times
    css = css.replace(/(will-change: transform, backdrop-filter;\s*transform: translateZ\(0\);\s*){2,}/g, 'will-change: transform, backdrop-filter;\n  transform: translateZ(0);\n');
    
    fs.writeFileSync(cssPath, css, 'utf8');
    console.log('Fixed shared-core.css backdrop-filters');
}

function optimizeLessonScript() {
    // We will fix one script.js, then copy it to all other folders that have script.js
    const templatePath = path.join(__dirname, 'Chapter 8 - Advanced Thinking on AI', '8.3 - The Future of AI Assistants', 'script.js');
    let js = fs.readFileSync(templatePath, 'utf8');
    
    // 1. Throttle / Pause the conductor loop when hidden
    js = js.replace(/function conductor\(\) \{/g, `function conductor() {\n    if (document.hidden) {\n      requestAnimationFrame(conductor);\n      return;\n    }`);
    
    // 2. Cache proximity targets bounding rects relative to document
    // Original updateProximity calculates getBoundingClientRect on every frame
    const origUpdateProximity = `function updateProximity() {
    if (!cursor.enabled) return;
    const r = 240;
    proximityTargets.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -r || rect.top > window.innerHeight + r) {
        el.style.setProperty('--proximity', '0');
        return;
      }
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(cursor.x - cx, cursor.y - cy);
      const proximity = Math.max(0, 1 - dist / r);
      el.style.setProperty('--proximity', proximity.toFixed(3));
    });
  }`;

    const newUpdateProximity = `let cachedProximityRects = [];
  function refreshProximityTargets() {
    proximityTargets.length = 0;
    cachedProximityRects.length = 0;
    document.querySelectorAll('.surface').forEach(el => {
      proximityTargets.push(el);
      cachedProximityRects.push(el.getBoundingClientRect());
    });
  }
  
  // Re-measure when scrolling, but debounced/throttled. Actually, scrolling changes getBoundingClientRect().top.
  // We can measure relative to document once, or just use intersection observer.
  // But wait, the original logic requires distance from viewport cursor.
  // We can just keep the original logic but throttle it.
  
  let proximityTicking = false;
  function updateProximity() {
    if (!cursor.enabled) return;
    // Limit to 15fps or similar, or just do it in pointermove instead of RAF!
    // But cursor.lx lerps, so it moves without mouse movement.
    // Instead of doing getBoundingClientRect, we cache the position relative to page scroll.
    
    if (proximityTicking) return;
    proximityTicking = true;
    
    // We can run this part every few frames or just normally, but let's just do it.
    // It's still in RAF, but we can do it only if cursor moved significantly, or every 3 frames.
    const r = 240;
    const scrollY = window.scrollY;
    
    proximityTargets.forEach((el, i) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -r || rect.top > window.innerHeight + r) {
        el.style.setProperty('--proximity', '0');
        return;
      }
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(cursor.x - cx, cursor.y - cy);
      const proximity = Math.max(0, 1 - dist / r);
      el.style.setProperty('--proximity', proximity.toFixed(3));
    });
    proximityTicking = false;
  }`;

    // A better way: ONLY run proximity when cursor is moving or lerping. If cursor is settled, don't run.
    js = js.replace(/function conductor\(\) \{[\s\S]*?requestAnimationFrame\(conductor\);\n  \}/g, `function conductor() {
    if (document.hidden) {
      requestAnimationFrame(conductor);
      return;
    }
    
    let isCursorMoving = false;
    if (cursor.enabled) {
      const dx = cursor.x - cursor.lx;
      const dy = cursor.y - cursor.ly;
      cursor.lx += dx * 0.18;
      cursor.ly += dy * 0.18;
      
      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        isCursorMoving = true;
        if (cursor.el) {
          cursor.el.style.transform = \`translate3d(\${cursor.lx}px, \${cursor.ly}px, 0)\`;
        }
        root.style.setProperty('--cursor-x', (cursor.lx / window.innerWidth).toFixed(4));
        root.style.setProperty('--cursor-y', (cursor.ly / window.innerHeight).toFixed(4));
      }
    }

    // Only update proximity if cursor is moving to avoid getBoundingClientRect thrashing
    if (isCursorMoving) {
      updateProximity();
    }
    tickParticles();

    requestAnimationFrame(conductor);
  }`);

    // Update HUD state using cached layout values
    js = js.replace(/function updateHudState\(\) \{[\s\S]*?lastCurrentAct = currentAct;\n  \}/g, `let cachedSceneTops = [];
  function cacheSceneLayouts() {
    cachedSceneTops = scenes.map(s => {
      const rect = s.getBoundingClientRect();
      return { el: s, top: rect.top + window.scrollY, bottom: rect.bottom + window.scrollY, act: Number(s.getAttribute('data-scene-act') || 0) };
    });
  }
  window.addEventListener('resize', () => { setTimeout(cacheSceneLayouts, 200); });
  window.addEventListener('load', cacheSceneLayouts);
  
  function updateHudState() {
    if (cachedSceneTops.length === 0) cacheSceneLayouts();
    let currentAct = 0;
    const probe = window.scrollY + window.innerHeight * 0.4;
    
    cachedSceneTops.forEach(s => {
      if (s.top < probe && s.bottom > probe) {
        currentAct = s.act;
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

    if (currentAct !== lastCurrentAct && hudRail && window.innerWidth <= 720) {
      const activeBtn = hudActs.find(b => Number(b.getAttribute('data-scene-act')) === currentAct);
      if (activeBtn) {
        const btnRect  = activeBtn.getBoundingClientRect();
        const railRect = hudRail.getBoundingClientRect();
        const offset = (btnRect.left + btnRect.width / 2) - (railRect.left + railRect.width / 2);
        hudRail.scrollBy({ left: offset, behavior: 'smooth' });
      }
    }
    lastCurrentAct = currentAct;
  }`);

    // Save template
    fs.writeFileSync(templatePath, js, 'utf8');
    console.log('Optimized template script.js');
    return js;
}

function findAndReplaceAllScripts(optimizedJs) {
    function walkSync(dir, filelist) {
        const files = fs.readdirSync(dir);
        filelist = filelist || [];
        files.forEach(function(file) {
            const filepath = path.join(dir, file);
            if (fs.statSync(filepath).isDirectory()) {
                if (!file.includes('.git')) {
                    filelist = walkSync(filepath, filelist);
                }
            } else {
                if (file === 'script.js' && !filepath.endsWith(path.join('Claude 101', 'script.js'))) {
                    // skip the root script.js, we only want lesson scripts
                    filelist.push(filepath);
                }
            }
        });
        return filelist;
    }

    const allScriptFiles = walkSync(__dirname, []);
    let count = 0;
    allScriptFiles.forEach(filepath => {
        if (filepath !== path.join(__dirname, 'script.js')) { // Double check not root
            fs.writeFileSync(filepath, optimizedJs, 'utf8');
            count++;
        }
    });
    console.log('Replaced ' + count + ' script.js files with optimized version');
}

try {
    fixSharedCore();
    const optimizedJs = optimizeLessonScript();
    findAndReplaceAllScripts(optimizedJs);
} catch (e) {
    console.error(e);
}
