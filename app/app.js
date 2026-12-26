/* AI Engineering Academy — application engine */
(function () {
  'use strict';

  const C = window.ACADEMY_CURRICULUM;
  const S1 = C.stage1;
  const PASS = S1.passMark || 80;
  const PREVIEW_KEY = 'aiea.preview';
  const KEY = 'aiea.progress.v1';
  const CODE_KEY = 'aiea.code.v1';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let main = $('#main');

  /* ======================================================= curriculum index
   * Every implemented stage is a curriculum block `stageN` with modules (exam units) and topics
   * (the roadmap tree the learner navigates). Module, lesson and topic ids are globally unique,
   * so the lookup tables are global; per-stage lists live in ST[n]. */
  const STAGE_NUMS = Object.keys(C).filter((k) => /^stage\d+$/.test(k)).map((k) => +k.slice(5)).sort((a, b) => a - b);
  const ST = {};
  const moduleById = {};
  const lessonById = {};
  const topicById = {};
  const allLessons = [];
  const projects = C.projects || [];
  const projectById = {}; projects.forEach((p) => { p.stage = p.stage || 1; projectById[p.id] = p; });
  const finalStageById = {};
  STAGE_NUMS.forEach((n) => {
    const S = C['stage' + n];
    const st = { n, S, modules: S.modules || [], lessons: [], topics: S.topics || [], seq: [] };
    st.modules.forEach((m) => {
      m.stage = n; moduleById[m.id] = m;
      m.lessons.forEach((l, i) => { l.module = m.id; l.index = i; l.stage = n; lessonById[l.id] = l; st.lessons.push(l); allLessons.push(l); });
    });
    const topicSeq = [];
    (function walk(list, parent) {
      list.forEach((t) => {
        t.parentTopic = parent; t.stage = n; topicById[t.id] = t;
        t.lessonObjs = (t.lessons || []).map((id) => lessonById[id]).filter(Boolean);
        t.lessonObjs.forEach((l, i) => { l.topic = t.id; l.tindex = i; topicSeq.push(l); });
        walk(t.children || [], t);
      });
    })(st.topics, null);
    // learning order: topic order when the tree covers every lesson, else module order
    st.seq = topicSeq.length === st.lessons.length ? topicSeq : st.lessons;
    st.projects = projects.filter((p) => p.stage === n);
    st.finalId = S.finalExamId || (n === 1 ? 'final' : `stage${n}-final`);
    finalStageById[st.finalId] = n;
    ST[n] = st;
  });
  const stageName = (n) => (ST[n] ? ST[n].S.title : ((C.roadmap.find((r) => r.id === n) || {}).title || ''));
  function topicPath(t) { const p = []; for (let x = t; x; x = x.parentTopic) p.unshift(x); return p; }
  function topicLessons(t) { return t.lessonObjs.concat(...(t.children || []).map(topicLessons)); }
  function topicStats(t) {
    const ls = topicLessons(t); const done = ls.filter(lessonComplete).length;
    return { total: ls.length, done, pct: ls.length ? Math.round((done / ls.length) * 100) : 0, complete: ls.length > 0 && done === ls.length };
  }
  // part exams: each module exam is shown at the end of the topic (part) that owns it
  const examInfo = {};
  STAGE_NUMS.forEach((n) => ST[n].topics.forEach((t) => (t.exams || []).forEach((e) => { examInfo[e.module] = { title: e.title, short: e.short || e.title, topic: t }; })));
  const examTitle = (mid) => (examInfo[mid] ? examInfo[mid].title : `Module ${moduleById[mid].num} Examination: ${moduleById[mid].title}`);
  const examShort = (mid) => (examInfo[mid] ? examInfo[mid].short : `M${moduleById[mid].num}`);
  function examTopicFor(mid) {
    if (examInfo[mid]) return examInfo[mid].topic;
    const l = moduleById[mid].lessons.find((x) => topicById[x.topic]);
    return l ? topicPath(topicById[l.topic])[0] : null;
  }
  function lessonPlace(l) {
    const t = topicById[l.topic];
    if (!t) return { label: `Module ${moduleById[l.module].num}`, n: l.index + 1, of: moduleById[l.module].lessons.length };
    return { label: topicPath(t).map((x) => x.title).join(' › '), n: l.tindex + 1, of: t.lessonObjs.length, topic: t };
  }

  /* ======================================================= progress store */
  function blank() { return { version: 1, created: Date.now(), lessons: {}, mistakes: {}, exams: {}, projects: {}, final: {}, last: null }; }
  /* `final` used to hold Stage 1's final exam record directly; it is now a map {stageNumber: record}. */
  function migrate(d) {
    const out = Object.assign(blank(), d);
    if (!out.final || typeof out.final !== 'object') out.final = {};
    else if (Array.isArray(out.final.attempts)) out.final = { 1: out.final };
    return out;
  }
  function load() {
    try { const raw = localStorage.getItem(KEY); if (raw) { const d = JSON.parse(raw); if (d && d.version === 1) return migrate(d); } } catch (e) { /* ignore */ }
    return blank();
  }
  let P = load();
  let saveWarned = false;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(P)); }
    catch (e) { if (!saveWarned) { toast('Progress could not be saved in this browser. Use Settings → Export to back it up.'); saveWarned = true; } }
  }
  let CODE = {};
  try { CODE = JSON.parse(localStorage.getItem(CODE_KEY) || '{}'); } catch (e) { CODE = {}; }
  let codeTimer = null;
  function saveCode() { clearTimeout(codeTimer); codeTimer = setTimeout(() => { try { localStorage.setItem(CODE_KEY, JSON.stringify(CODE)); } catch (e) { /* ignore */ } }, 400); }

  function lessonRec(id) {
    if (!P.lessons[id]) P.lessons[id] = { opened: null, exercises: {}, quiz: { attempts: [], best: null, passed: false } };
    return P.lessons[id];
  }
  function examRec(id) {
    if (!P.exams[id]) P.exams[id] = { attempts: [], best: null, passed: false, weak: [], challenges: {} };
    return P.exams[id];
  }
  function projectRec(id) {
    if (!P.projects[id]) P.projects[id] = { milestones: {}, criteria: {}, review: {}, signedOff: false };
    return P.projects[id];
  }

  /* ======================================================= status helpers */
  function lessonComplete(l) {
    const r = P.lessons[l.id];
    return !!(l.ready && r && r.quiz.passed && (l.exerciseIds || []).every((e) => r.exercises[e]));
  }
  function lessonStatus(l) {
    if (!l.ready) return 'pending';
    if (lessonComplete(l)) return 'done';
    return P.lessons[l.id] && P.lessons[l.id].opened ? 'started' : 'new';
  }
  function moduleStats(m) {
    const total = m.lessons.length;
    const ready = m.lessons.filter((l) => l.ready).length;
    const done = m.lessons.filter(lessonComplete).length;
    const examPassed = !!(P.exams[m.id] && P.exams[m.id].passed);
    const complete = done === total && examPassed;
    const pct = Math.round(((done + (examPassed ? 1 : 0)) / (total + 1)) * 100);
    return { total, ready, done, examPassed, complete, pct };
  }
  function projectStats(p) {
    const r = P.projects[p.id] || { milestones: {}, criteria: {}, review: {} };
    const ms = (p.milestones || []).length, msDone = (p.milestones || []).filter((x) => r.milestones[x.id]).length;
    const cr = (p.acceptance || []).length, crDone = (p.acceptance || []).filter((x, i) => r.criteria[i]).length;
    const rv = (p.review || []).length, rvDone = (p.review || []).filter((x, i) => r.review[i]).length;
    const complete = ms === msDone && cr === crDone && rv === rvDone && !!r.signedOff;
    const total = ms + cr + rv + 1, done = msDone + crDone + rvDone + (r.signedOff ? 1 : 0);
    return { ms, msDone, cr, crDone, rv, rvDone, complete, pct: Math.round((done / total) * 100) };
  }
  const hasOptional = (n) => ST[n].projects.some((p) => p.required);
  const neededProjects = (n) => (hasOptional(n) ? ST[n].projects.filter((p) => p.required) : ST[n].projects);
  function stageStats(n = 1) {
    const st = ST[n];
    if (!st) return { lessonsTotal: 0, lessonsDone: 0, modulesComplete: 0, modulesTotal: 0, finalPassed: false, projDone: 0, projTotal: 0, complete: false, pct: 0 };
    const modules = st.modules, projects = st.projects;
    const ms = modules.map(moduleStats);
    const lessonsTotal = st.lessons.length;
    const lessonsDone = st.lessons.filter(lessonComplete).length;
    const modulesComplete = ms.filter((s) => s.complete).length;
    const fr = P.final && P.final[n];
    const finalPassed = !!((fr && fr.passed) || (P.exams[st.finalId] && P.exams[st.finalId].passed));
    const hasFinal = !!(st.S.finalExamReady || modules.length);
    // a stage may mark some projects as `required: true`; the others are optional then and don't count. No marks = all count.
    const need = neededProjects(n);
    const projDone = need.filter((p) => projectStats(p).complete).length;
    // a stage needs: every module complete, the final exam passed (if the stage has one) and every needed project signed off
    const complete = (modules.length || projects.length) > 0 && modulesComplete === modules.length && (finalPassed || !hasFinal) && projDone === need.length;
    const units = lessonsTotal + modules.length + (hasFinal ? 1 : 0) + need.length;
    const unitsDone = lessonsDone + ms.filter((s) => s.examPassed).length + (hasFinal && finalPassed ? 1 : 0) + projDone;
    return { lessonsTotal, lessonsDone, modulesComplete, modulesTotal: modules.length, finalPassed, hasFinal, projDone, projTotal: need.length, complete, pct: units ? Math.round((unitsDone / units) * 100) : 0 };
  }
  /* ---- unlocking. ALL_STAGES_OPEN = true: every implemented stage and its final exam is open in any order.
     Completion (and the progress counters) still follow the rules: all lessons, module exams, the final exam and projects.
     Set it to false to go back to sequential unlocking (stage N opens when stage N-1 is complete, or with "Preview locked stages"). */
  const ALL_STAGES_OPEN = true;
  function previewOn() { try { return localStorage.getItem(PREVIEW_KEY) === '1'; } catch (e) { return false; } }
  function earnedUnlock(n) { return n === 1 || (ALL_STAGES_OPEN ? !!ST[n] : (!!ST[n - 1] && stageStats(n - 1).complete)); }
  function stageUnlocked(n) { return !!ST[n] && (earnedUnlock(n) || previewOn()); }
  function currentStage() {
    // the learner's stage: the first implemented stage that is unlocked by progress and not yet complete
    const open = STAGE_NUMS.filter(earnedUnlock);
    return open.find((n) => !stageStats(n).complete) || open[open.length - 1] || 1;
  }
  function exercisesDoneCount() {
    let n = 0; Object.values(P.lessons).forEach((r) => { n += Object.values(r.exercises || {}).filter(Boolean).length; }); return n;
  }
  function avgQuiz() {
    const vals = Object.values(P.lessons).map((r) => r.quiz && r.quiz.best).filter((v) => v != null);
    return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null;
  }
  function openMistakes() { return Object.entries(P.mistakes).filter(([, m]) => !m.resolved); }
  function weakLessons() {
    const set = new Map();
    allLessons.forEach((l) => {
      const r = P.lessons[l.id];
      if (r && r.quiz.best != null && r.quiz.best < 90) set.set(l.id, `Best quiz score ${r.quiz.best}%`);
    });
    Object.entries(P.exams).forEach(([mid, e]) => (e.weak || []).forEach((lid) => { if (lessonById[lid]) set.set(lid, `Weak in ${moduleById[mid] ? examTitle(mid) : 'an exam'}`); }));
    openMistakes().forEach(([, m]) => { if (m.lesson && lessonById[m.lesson] && !set.has(m.lesson)) set.set(m.lesson, 'Has unresolved mistakes'); });
    return Array.from(set.entries()).map(([id, why]) => ({ lesson: lessonById[id], why }));
  }

  function recommendations(n) {
    const recs = [];
    const { seq, modules } = ST[n];
    const projects = ST[n].projects;
    const next = seq.find((l) => l.ready && !lessonComplete(l));
    if (next) {
      const r = P.lessons[next.id];
      const pl = lessonPlace(next);
      let reason = `${pl.label} · Lesson ${pl.n} of ${pl.of}`;
      if (r && r.quiz.attempts.length && !r.quiz.passed) reason = `Quiz not passed yet (best ${r.quiz.best}%). Retry after revising.`;
      else if (r && r.quiz.passed) reason = 'Quiz passed. Finish the remaining practice exercises.';
      else if (r && r.opened) reason = 'You started this lesson. Pick up where you left off.';
      recs.push({ kind: 'lesson', title: next.title, reason, href: `#/lesson/${next.id}` });
    }
    modules.forEach((m) => {
      const s = moduleStats(m);
      if (m.examReady && s.done === s.total && !s.examPassed) recs.unshift({ kind: 'exam', title: examTitle(m.id), reason: 'All lessons it covers are complete. Take the exam to finish this part.', href: `#/exam/${m.id}` });
    });
    const om = openMistakes().length;
    if (om >= 3) recs.push({ kind: 'revise', title: 'Practise your mistakes', reason: `${om} incorrect answers are waiting for review in the Revision Center.`, href: '#/revision' });
    weakLessons().slice(0, 2).forEach((w) => recs.push({ kind: 'revise', title: `Revise: ${w.lesson.title}`, reason: w.why, href: `#/lesson/${w.lesson.id}` }));
    // required projects first; optional ones only when no required one is left
    const needed = neededProjects(n);
    const pool = needed.every((p) => projectStats(p).complete) ? projects : needed;
    pool.forEach((p) => {
      const prereq = (p.after || []).every((mid) => moduleById[mid] && moduleStats(moduleById[mid]).complete);
      if (prereq && !projectStats(p).complete) recs.push({ kind: 'project', title: p.title, reason: hasOptional(n) ? `${p.required ? 'Required' : 'Optional'} project. The modules it builds on are complete.` : 'Prerequisite modules complete. Start building.', href: `#/project/${p.id}` });
    });
    if (!next) {
      const pend = modules.find((m) => !m.lessons.every((l) => l.ready));
      if (pend) recs.push({ kind: 'pending', title: pend.title, reason: 'These lessons are coming in the next content batch.', href: examTopicFor(pend.id) ? `#/topic/${examTopicFor(pend.id).id}` : `#/module/${pend.id}` });
    }
    return recs;
  }

  /* ======================================================= content loading */
  const bundles = {};
  const waiting = {};
  const finalBundles = {};
  window.ACADEMY = {
    registerModule(b) { bundles[b.id] = b; (waiting[b.id] || []).forEach((f) => f(b)); delete waiting[b.id]; },
    registerFinal(f) { const n = f.stage || 1; const k = 'final:' + n; finalBundles[n] = f; (waiting[k] || []).forEach((cb) => cb(f)); delete waiting[k]; },
  };
  function loadScriptOnce(key, src) {
    return new Promise((resolve, reject) => {
      (waiting[key] = waiting[key] || []).push(resolve);
      if ($(`script[data-bundle="${key}"]`)) return;
      const s = document.createElement('script');
      s.src = src; s.dataset.bundle = key;
      s.onerror = () => { s.remove(); reject(new Error('Could not load ' + src)); };
      document.body.appendChild(s);
    });
  }
  function loadModule(mid) {
    if (bundles[mid]) return Promise.resolve(bundles[mid]);
    const n = moduleById[mid] ? moduleById[mid].stage : 1;
    return loadScriptOnce(mid, `data/stage${n}/${mid}.js`);
  }
  function loadFinal(n = 1) { return finalBundles[n] ? Promise.resolve(finalBundles[n]) : loadScriptOnce('final:' + n, `data/stage${n}/final.js`); }

  /* ======================================================= UI helpers */
  let toastTimer = null;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
  }
  const bar = (pct, ok) => `<div class="progress ${ok ? 'ok' : ''}"><span style="width:${Math.max(0, Math.min(100, pct))}%"></span></div>`;
  const fmtDate = (ts) => new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  const LEVEL = { basic: 'Basic understanding', practical: 'Practical implementation', challenge: 'Problem-solving challenge' };
  const QTYPE = { mc: 'Multiple choice', predict: 'Predict the output', debug: 'Debugging', scenario: 'Scenario', code: 'Code interpretation', input: 'Type the answer' };
  function render(html, wide) { main.innerHTML = `<div class="page ${wide ? 'wide' : ''}">${html}</div>`; window.scrollTo(0, 0); }

  /* code blocks: copy / edit / run */
  function enhanceCode(root) {
    $$('.code', root).forEach((block) => {
      if (block.dataset.enhanced) return; block.dataset.enhanced = '1';
      const barEl = $('.code-bar', block); if (!barEl) return;
      const srcEl = $('.code-src', block);
      const src = srcEl ? srcEl.value : $('pre', block).innerText;
      const copy = document.createElement('button'); copy.textContent = 'Copy';
      copy.onclick = () => copyText(editorOf(block) ? editorOf(block).value : src).then(() => { copy.textContent = 'Copied'; setTimeout(() => { copy.textContent = 'Copy'; }, 1200); });
      barEl.appendChild(copy);
      if (block.dataset.run) {
        const edit = document.createElement('button'); edit.textContent = 'Edit';
        edit.onclick = () => {
          const pre = $('pre', block); let ed = editorOf(block);
          if (!ed) { ed = document.createElement('textarea'); ed.className = 'editor'; ed.spellcheck = false; ed.value = src; ed.rows = Math.min(24, src.split('\n').length + 2); tabSupport(ed); pre.after(ed); pre.hidden = true; edit.textContent = 'Reset'; ed.focus(); }
          else { ed.remove(); pre.hidden = false; edit.textContent = 'Edit'; }
        };
        const run = document.createElement('button'); run.textContent = '▶ Run'; run.className = 'run';
        run.onclick = () => runInto(block, editorOf(block) ? editorOf(block).value : src, null, run);
        barEl.appendChild(edit); barEl.appendChild(run);
      }
    });
  }
  const editorOf = (block) => $('textarea.editor', block);
  function copyText(t) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t);
    const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ } ta.remove(); return Promise.resolve();
  }
  function tabSupport(ta) {
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText('    ', s, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); }
    });
  }
  async function runInto(container, code, check, btn) {
    let out = $(':scope > .run-out', container);
    if (!out) { out = document.createElement('div'); out.className = 'run-out'; container.appendChild(out); }
    const firstLoad = !window.PyRunner.isReady();
    const pk = window.PyRunner.needsPackages && window.PyRunner.needsPackages(code + '\n' + (check || ''));
    out.innerHTML = `<span class="lbl">Output</span><span class="note">${firstLoad ? 'Loading Python in your browser (first run takes a few seconds)…' : pk ? 'Loading packages (NumPy, matplotlib…) and running…' : 'Running…'}</span>`;
    if (btn) btn.disabled = true;
    try {
      const res = await window.PyRunner.run(code, check);
      let html = `<span class="lbl">Output</span>`;
      const text = res.output || '';
      const imgs = (res.images || []).map((b64) => `<img class="run-fig" alt="Figure produced by the code" src="data:image/png;base64,${b64}">`).join('');
      html += text ? `<span class="${res.ok ? '' : 'err'}">${esc(text)}</span>` : (imgs ? '' : '<span class="note">(no output: nothing was printed)</span>');
      html += imgs;
      if (/can't start new thread|multiprocessing|_multiprocessing/.test(text)) html += '\n<span class="note">ℹ Threads and processes cannot run inside the browser. Copy this code and run it locally with python3 to see it work.</span>';
      if (check) html += res.checkOk ? '\n<span class="okc">✓ All checks passed.</span>' : (res.ok ? '' : '\n<span class="err">✗ Fix the error above, then check again.</span>');
      out.innerHTML = html;
      return res;
    } catch (e) {
      out.innerHTML = `<span class="lbl">Output</span><span class="err">Python could not be loaded (${esc(e.message)}).\nThe in-browser runner needs an internet connection the first time. You can always copy the code and run it locally with: python3 file.py</span>`;
      return { ok: false, checkOk: false, unavailable: true };
    } finally { if (btn) btn.disabled = false; }
  }

  /* ======================================================= sidebar */
  /* the stage a route belongs to: drives the sidebar tree and the fixed links */
  function routeStage(route) {
    const [view, arg, params] = route;
    if (view === 'lesson' && lessonById[arg]) return lessonById[arg].stage;
    if (view === 'topic' && topicById[arg]) return topicById[arg].stage;
    if ((view === 'module' || view === 'exam') && moduleById[arg]) return moduleById[arg].stage;
    if (view === 'project' && projectById[arg]) return projectById[arg].stage;
    if ((view === 'stage' || view === 'final-exam' || view === 'projects') && arg && ST[+arg]) return +arg;
    if (view === 'final-exam' && !arg) return 1;
    if (params && params.get('stage') && ST[+params.get('stage')]) return +params.get('stage');
    return currentStage();
  }
  function renderSidebar(route) {
    const sb = $('#sidebar');
    const [view, arg] = route;
    const n = routeStage(route);
    const st = ST[n];
    const topics = st.topics;
    const link = (href, label, active, extra = '') => `<a class="nav-link ${active ? 'active' : ''}" href="${href}">${label}${extra}</a>`;
    const om = openMistakes().length;
    const finalHref = n === 1 ? '#/final-exam' : `#/final-exam/${n}`;
    let html = '';
    if (STAGE_NUMS.length > 1) {
      html += `<div class="stage-switch" aria-label="Choose a stage">${STAGE_NUMS.map((k) => `<a href="#/stage/${k}" class="${k === n ? 'active' : ''} ${stageUnlocked(k) ? '' : 'locked'}" title="Stage ${k}: ${esc(stageName(k))}${stageUnlocked(k) ? '' : ' (locked)'}">${stageStats(k).complete ? '✓' : stageUnlocked(k) ? k : '🔒' + k}</a>`).join('')}<a href="#/" class="rm" title="Full roadmap on the dashboard">All ${C.roadmap.length}</a></div>`;
    }
    html += `<div class="nav-group">
      ${link('#/', '🏠 Dashboard', view === 'home')}
      ${link(`#/stage/${n}`, `🎯 Stage ${n} Overview`, view === 'stage' && (+arg || 1) === n)}
      ${link('#/revision', '🔁 Revision Center', view === 'revision', om ? `<span class="badge bad">${om}</span>` : '')}
      ${link(`#/projects/${n}`, `🛠 Stage ${n} Projects`, view === 'projects' || view === 'project')}
      ${stageStats(n).hasFinal ? link(finalHref, `🏁 Stage ${n} Final Exam`, view === 'final-exam') : ''}
      ${link('#/settings', '⚙️ Settings & Backup', view === 'settings')}
    </div>`;
    if (!stageUnlocked(n)) {
      html += `<div class="nav-group"><div class="nav-label">${n} · ${esc(st.S.title)}</div><div class="small muted" style="padding:4px 12px">${ALL_STAGES_OPEN ? '⏳ Lessons for this stage are being written.' : `🔒 Locked until Stage ${n - 1} is complete. Turn on “Preview locked stages” in Settings to look inside.`}</div></div>`;
      sb.innerHTML = html;
      return;
    }
    const dotCls = (s) => (s === 'done' ? 'done' : s === 'started' ? 'started' : s === 'pending' ? 'locked' : '');
    if (topics.length) {
      const activeLesson = view === 'lesson' ? lessonById[arg] : null;
      const activeTopic = activeLesson ? topicById[activeLesson.topic] : view === 'topic' ? topicById[arg] : (view === 'exam' || view === 'module') && moduleById[arg] ? examTopicFor(arg) : null;
      const openIds = new Set(activeTopic ? topicPath(activeTopic).map((t) => t.id) : []);
      const navTopic = (t, num) => {
        const s = topicStats(t);
        const lessonsHtml = t.lessonObjs.map((l, i) => { const ls = lessonStatus(l); return `<a href="#/lesson/${l.id}" class="${view === 'lesson' && arg === l.id ? 'active' : ''} ${ls === 'pending' ? 'disabled' : ''}"><span class="dot ${dotCls(ls)}"></span>${i + 1}. ${esc(l.title)}</a>`; }).join('');
        const badge = num != null ? `<span class="mod-num ${s.complete ? 'done' : ''}">${num}</span>` : `<span class="dot ${s.complete ? 'done' : s.done ? 'started' : ''}"></span>`;
        return `<details class="nav-mod ${num == null ? 'nav-topic-child' : ''}" ${openIds.has(t.id) ? 'open' : ''}><summary>
          <svg class="chev" width="12" height="12" viewBox="0 0 12 12"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>
          ${badge}<span class="mod-title">${esc(t.title)}</span><span class="nav-count">${s.done}/${s.total}</span></summary>
          <div class="nav-sub">
            <a href="#/topic/${t.id}" class="${view === 'topic' && arg === t.id ? 'active' : ''}"><span class="dot ${s.complete ? 'done' : ''}" style="border-radius:3px"></span>Topic overview</a>
            ${lessonsHtml}${(t.children || []).map((c) => navTopic(c, null)).join('')}
            ${(t.exams || []).map((e) => { const m = moduleById[e.module]; const ms = m ? moduleStats(m) : null; return m ? `<a href="#/exam/${m.id}" class="nav-exam-link ${view === 'exam' && arg === m.id ? 'active' : ''} ${m.examReady ? '' : 'disabled'}"><span class="exam-ic ${ms.examPassed ? 'done' : ''}">${ms.examPassed ? '✓' : '✎'}</span>${esc(e.title)}</a>` : ''; }).join('')}
          </div></details>`;
      };
      html += `<div class="nav-group"><div class="nav-label">${n} · ${esc(st.S.title)}</div>${topics.map((t, i) => navTopic(t, i + 1)).join('')}</div>`;
    } else if (st.modules.length) {
      html += `<div class="nav-group"><div class="nav-label">${n} · ${esc(st.S.title)}</div>${st.modules.map((m) => `<a class="nav-link ${(view === 'module' || view === 'exam') && arg === m.id ? 'active' : ''}" href="#/module/${m.id}">${esc(m.title)}</a>`).join('')}</div>`;
    } else if (st.projects.length) {
      html += `<div class="nav-group"><div class="nav-label">${n} · ${esc(st.S.title)}</div>${st.projects.map((p) => `<a class="nav-link ${view === 'project' && arg === p.id ? 'active' : ''}" href="#/project/${p.id}"><span class="dot ${projectStats(p).complete ? 'done' : projectStats(p).pct ? 'started' : ''}"></span>${esc(p.title)}</a>`).join('')}</div>`;
    }
    sb.innerHTML = html;
  }

  /* ======================================================= views */
  function viewHome() {
    const n = currentStage();
    const S = ST[n].S;
    const ss = stageStats(n);
    const recs = recommendations(n);
    const first = recs[0];
    const avg = avgQuiz();
    const om = openMistakes().length;
    const topics = ST[n].topics;
    let html = `<section class="hero">
      <div class="eyebrow" style="color:rgba(255,255,255,.8)">Current stage · Stage ${n} of ${C.roadmap.length}</div>
      <h1>${esc(S.title)}</h1>
      <p>${esc(S.objective)}</p>
      ${bar(ss.pct)}
      <div class="small" style="margin-top:6px;opacity:.9">${ss.pct}% of Stage ${n} complete · ${projectsOnly(n) ? `${ss.projDone}/${ss.projTotal} ${hasOptional(n) ? 'required ' : ''}projects` : `${ss.lessonsDone}/${ss.lessonsTotal} lessons · ${ss.modulesComplete}/${ss.modulesTotal} modules`}</div>
      <div class="btn-row">${first ? `<a class="btn" href="${first.href}">${first.kind === 'lesson' ? 'Continue: ' : ''}${esc(first.title)} →</a>` : ''}
      <a class="btn ghost" href="#/stage/${n}">Stage overview</a></div>
    </section>
    <div class="grid grid-4">
      <div class="card stat"><div class="num">${projectsOnly(n) ? allLessons.filter(lessonComplete).length : ss.lessonsDone}</div><div class="lbl">Lessons completed${projectsOnly(n) ? ' (all stages)' : ''}</div></div>
      <div class="card stat"><div class="num">${avg == null ? '–' : avg + '%'}</div><div class="lbl">Average best quiz score</div></div>
      <div class="card stat"><div class="num">${exercisesDoneCount()}</div><div class="lbl">Exercises completed</div></div>
      <div class="card stat"><div class="num">${om}</div><div class="lbl">Mistakes to review</div></div>
    </div>
    <h2>Recommended next</h2>
    <div class="card" style="padding:6px 0">${recs.length ? recs.slice(0, 5).map((r) => `<a class="lesson-row" href="${r.href}"><span class="ln ${r.kind === 'revise' ? 'started' : ''}">${{ lesson: '▶', exam: '✎', revise: '↺', project: '🛠', pending: '…' }[r.kind]}</span><span class="lt"><span class="t">${esc(r.title)}</span><span class="s">${esc(r.reason)}</span></span></a>`).join('') : `<div class="empty">${projectsOnly(n) && !ss.complete ? 'The projects of this stage build on modules you haven’t completed yet. You can open any project below at any time.' : 'Everything available is complete. Great work!'}</div>`}</div>
    ${projectsOnly(n) ? projectGroups(n, 'h2') : `<h2>Stage ${n} topics</h2>
    <div class="grid grid-2">${topics.length ? topics.map(topicCard).join('') : ST[n].modules.map(moduleCard).join('')}</div>`}
    <h2>Your AI Engineering roadmap</h2>
    <div class="card">${roadmapHtml(n)}</div>`;
    render(html, true);
  }
  function roadmapHtml(curN) {
    return `<ol class="roadmap">${C.roadmap.map((rs) => {
      const k = rs.id;
      const ss = stageStats(k);
      const cur = k === curN;
      const done = !!ST[k] && ss.complete;
      const earned = !!ST[k] && earnedUnlock(k);
      const locked = !earned && !done && !(ALL_STAGES_OPEN && !ST[k]);   // with all stages open, only "Lessons coming" marks unwritten stages
      const peek = locked && stageUnlocked(k);
      return `<li class="${done ? 'rm-done' : cur ? 'rm-current' : locked ? 'rm-locked' : ''}"><span class="rm-node">${done ? '✓' : locked ? '🔒' : k}</span>
        <div class="rm-body"><div class="rm-title">Stage ${k}: ${esc(rs.title)} ${done ? '<span class="badge ok">Complete</span>' : cur ? '<span class="badge accent">Current stage</span>' : locked ? `<span class="badge">${peek ? 'Locked · preview on' : 'Locked'}</span>` : ''}${ST[k] ? '' : ' <span class="badge">Lessons coming</span>'}</div>
        <div class="rm-sum">${esc(rs.summary)}</div>
        ${(cur || done || (earned && ST[k])) ? `<div style="margin-top:8px;max-width:360px">${bar(ss.pct, done)}</div><div class="small muted" style="margin-top:4px"><a href="#/stage/${k}">Open Stage ${k} →</a></div>` : ''}
        ${locked && k === curN + 1 && !ALL_STAGES_OPEN ? `<div class="small muted" style="margin-top:4px">Unlocks when Stage ${curN} requirements are met: all lessons and module exams, the final exam and all projects.</div>` : ''}
        ${!(cur || done || (earned && ST[k])) ? `<div class="small" style="margin-top:4px"><a href="#/stage/${k}">See what this stage covers →</a></div>` : ''}
        </div></li>`;
    }).join('')}</ol>`;
  }
  function moduleCard(m) {
    const s = moduleStats(m);
    const status = s.complete ? '<span class="badge ok">Complete</span>' : s.ready === 0 ? '<span class="badge">Coming next</span>' : s.done ? '<span class="badge accent">In progress</span>' : '<span class="badge accent">Available</span>';
    return `<a class="card mod-card" href="#/module/${m.id}"><div class="mc-top"><span class="eyebrow" style="margin:0">Module ${m.num}</span>${status}</div>
      <div class="mc-title">${esc(m.title)}</div><div class="small muted">${s.done}/${s.total} lessons · exam ${s.examPassed ? 'passed' : m.examReady ? 'available' : 'pending'}</div>${bar(s.pct, s.complete)}</a>`;
  }

  function viewStage(n) {
    const st = ST[n]; const S = st.S; const modules = st.modules; const projects = st.projects; const topics = st.topics;
    const ss = stageStats(n);
    const reqs = [];
    if (modules.length) reqs.push([ss.modulesComplete === modules.length, `Complete every lesson (quiz ≥ ${PASS}% plus all exercises) and pass all ${modules.length} module exams (${ss.modulesComplete}/${modules.length})`]);
    if (ss.hasFinal) reqs.push([ss.finalPassed, `Pass the Stage ${n} comprehensive final exam (≥ ${PASS}%)`]);
    if (projects.length) reqs.push([ss.projDone === ss.projTotal, `Complete and self-review ${hasOptional(n) ? `the ${ss.projTotal} required projects` : 'all projects'} against their acceptance criteria (${ss.projDone}/${ss.projTotal})`]);
    const label = n === currentStage() ? 'Current learning stage' : ss.complete ? 'Complete' : earnedUnlock(n) ? 'Unlocked' : 'Preview (locked)';
    let html = `<div class="crumbs"><a href="#/">Dashboard</a> / Stage ${n}</div>
      <div class="eyebrow">Stage ${n} · ${label}</div><h1>${esc(S.title)}</h1>
      <p class="muted">${esc(S.objective)}</p>
      ${earnedUnlock(n) ? '' : `<div class="lock-note" style="margin-bottom:14px">👁 You are previewing a locked stage. Progress you make here is kept, and the stage unlocks for real once Stage ${n - 1} is complete.</div>`}
      <div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><b>Stage progress</b><span class="badge ${ss.complete ? 'ok' : 'accent'}">${ss.pct}%</span></div>
      <div style="margin:10px 0 14px">${bar(ss.pct, ss.complete)}</div>
      <div class="small muted" style="margin-bottom:6px">Completion requirements${ss.hasFinal ? ' (a passing exam score alone is not mastery)' : ''}:</div>
      ${reqs.map(([met, t]) => `<div class="req ${met ? 'met' : ''}"><span class="ic">${met ? '✓' : ''}</span>${esc(t)}</div>`).join('')}
      ${ss.complete ? `<p><b>Stage ${n} is complete.${ST[n + 1] && !ALL_STAGES_OPEN ? ` Stage ${n + 1} is now unlocked.` : ''}</b></p>` : ''}</div>`;
    if (topics.length) {
      topics.forEach((t, i) => {
        const kids = t.children && t.children.length ? t.children : [t];
        const exams = (t.exams || []).filter((e) => moduleById[e.module]).map((e) => examCard(e.module)).join('');
        const hasKids = t.children && t.children.length;
        html += `<div class="part-title">${i + 1}. ${esc(t.title)}${t.extra ? ' <span class="badge">Additional topic</span>' : ''}</div><div class="grid grid-2">${kids.map(topicCard).join('')}${hasKids ? '' : exams}</div>`;
        if (hasKids && exams) html += `<div class="sub-title">✎ ${esc(t.title)} exams</div><div class="grid grid-2">${exams}</div>`;
        if (!exams) { const via = [...new Set(topicLessons(t).map((l) => l.module))]; html += `<p class="small muted" style="margin-top:8px">Assessed in: ${via.map((mid) => `<a href="#/exam/${mid}">${esc(examTitle(mid))}</a>`).join(', ')}</p>`; }
      });
    } else if (modules.length) {
      html += `<div class="part-title">Modules</div><div class="grid grid-2">${modules.map(moduleCard).join('')}</div>`;
    }
    if (projects.length) html += hasOptional(n) ? projectGroups(n) : `<div class="part-title">${topics.length || modules.length ? 'Cumulative Projects' : 'Projects'}</div><div class="grid grid-2">${projects.map(projectCard).join('')}</div>`;
    if (ss.hasFinal) html += `<div class="part-title">Stage assessment</div>
      <a class="card mod-card" href="${n === 1 ? '#/final-exam' : '#/final-exam/' + n}"><div class="mc-top"><span class="eyebrow" style="margin:0">Final</span>${ss.finalPassed ? '<span class="badge ok">Passed</span>' : ALL_STAGES_OPEN ? (S.finalExamReady ? '<span class="badge">Open</span>' : '<span class="badge">Coming soon</span>') : '<span class="badge">Locked until all module exams are passed</span>'}</div><div class="mc-title">${esc(finalTitle(n))}</div><div class="small muted">${esc(S.finalSummary || (n === 1 ? 'Python, data structures and algorithms, Git, the command line, HTTP and APIs, software design, and practical coding.' : 'Everything in this stage: concepts, code reading, debugging and integrative coding challenges.'))}</div></a>`;
    render(html, true);
  }
  const finalTitle = (n) => `Stage ${n} Comprehensive Examination`;
  function examCard(mid) {
    const m = moduleById[mid]; const s = moduleStats(m); const er = P.exams[mid];
    const status = s.examPassed ? '<span class="badge ok">Passed</span>' : m.examReady ? '<span class="badge accent">Available</span>' : '<span class="badge">Coming next</span>';
    const sub = `Covers ${s.total} lessons · ${s.done}/${s.total} complete${er && er.best != null ? ` · best ${er.best}%` : ''}`;
    return `<a class="card mod-card exam-card" href="#/exam/${m.id}"><div class="mc-top"><span class="eyebrow" style="margin:0">✎ Part exam</span>${status}</div>
      <div class="mc-title">${esc(examTitle(mid))}</div><div class="small muted">${sub}</div>${bar(s.pct, s.complete)}</a>`;
  }
  function afterLabel(p) {
    const after = p.after || [];
    // modules of other stages: name the stages, since module names alone wouldn't say where they are
    if (after.length && after.every((mid) => moduleById[mid] && moduleById[mid].stage !== p.stage)) {
      const ks = [...new Set(after.map((mid) => moduleById[mid].stage))].sort((a, b) => a - b);
      return `Stage${ks.length > 1 ? 's' : ''} ${ks.length > 1 ? `${ks.slice(0, -1).join(', ')} and ${ks[ks.length - 1]}` : ks[0]}`;
    }
    if (after.length && after.length === ST[p.stage].modules.length) return 'all module exams';
    const groups = []; // collapse "Python 1, Python 2, Python 3" into "Python 1–3"
    [...new Set(after.map(examShort))].forEach((sh) => {
      const m = /^(.*) (\d+)$/.exec(sh); const last = groups[groups.length - 1];
      if (m && last && last.base === m[1] && last.to === +m[2] - 1) last.to = +m[2];
      else groups.push(m ? { base: m[1], from: +m[2], to: +m[2] } : { label: sh });
    });
    return groups.map((g) => g.label || (g.from === g.to ? `${g.base} ${g.from}` : `${g.base} ${g.from}–${g.to}`)).join(', ');
  }
  function topicCard(t) {
    const s = topicStats(t);
    const status = s.complete ? '<span class="badge ok">Complete</span>' : s.done ? '<span class="badge accent">In progress</span>' : '<span class="badge accent">Available</span>';
    const eyebrow = t.parentTopic ? esc(t.parentTopic.title) : `Topic ${ST[t.stage].topics.indexOf(t) + 1}${t.extra ? ' · Additional' : ''}`;
    const sub = t.children && t.children.length ? `${t.children.length} subtopics · ${s.done}/${s.total} lessons` : `${s.done}/${s.total} lessons`;
    return `<a class="card mod-card" href="#/topic/${t.id}"><div class="mc-top"><span class="eyebrow" style="margin:0">${eyebrow}</span>${status}</div>
      <div class="mc-title">${esc(t.title)}</div><div class="small muted">${sub}</div>${bar(s.pct, s.complete)}</a>`;
  }
  function lessonListHtml(list) {
    return `<div class="card" style="padding:0"><ul class="lesson-list">${list.map((l, i) => {
      const st = lessonStatus(l); const r = P.lessons[l.id];
      const exDone = r ? (l.exerciseIds || []).filter((e) => r.exercises[e]).length : 0;
      const meta = l.ready ? `${r && r.quiz.best != null ? `<span class="badge ${r.quiz.passed ? 'ok' : 'bad'}">Quiz ${r.quiz.best}%</span>` : '<span class="badge">Quiz –</span>'}<span class="badge ${exDone === (l.exerciseIds || []).length ? 'ok' : ''}">Exercises ${exDone}/${(l.exerciseIds || []).length}</span>` : '<span class="badge">Coming soon</span>';
      const inner = `<span class="ln ${st === 'done' ? 'done' : st === 'started' ? 'started' : ''}">${st === 'done' ? '✓' : i + 1}</span><span class="lt"><span class="t">${esc(l.title)}</span><span class="s">${l.minutes ? `~${l.minutes} min` : ''}${l.covers ? `${l.minutes ? ' · ' : ''}${esc(l.covers)}` : ''}</span></span><span class="lm">${meta}</span>`;
      return `<li>${l.ready ? `<a class="lesson-row" href="#/lesson/${l.id}">${inner}</a>` : `<div class="lesson-row pending">${inner}</div>`}</li>`;
    }).join('')}</ul></div>`;
  }
  function viewTopic(tid) {
    const t = topicById[tid]; if (!t) return notFound();
    if (!guard(t.stage)) return;
    const n = t.stage;
    const path = topicPath(t);
    const s = topicStats(t);
    const all = topicLessons(t);
    const mods = [...new Set(all.map((l) => l.module))].map((id) => moduleById[id]);
    let html = `<div class="crumbs"><a href="#/">Dashboard</a> / <a href="#/stage/${n}">Stage ${n}</a> / ${path.map((x, i) => i < path.length - 1 ? `<a href="#/topic/${x.id}">${esc(x.title)}</a>` : esc(x.title)).join(' / ')}</div>
      <div class="eyebrow">Stage ${n} · ${esc(stageName(n))}${t.parentTopic ? ' › ' + esc(t.parentTopic.title) : ''}</div><h1>${esc(t.title)}</h1>
      ${t.extra ? `<p class="small muted">Additional topic: not a separate item in the roadmap, but part of the ${esc(stageName(n))} curriculum.</p>` : ''}
      ${t.summary ? `<p class="muted">${esc(t.summary)}</p>` : ''}
      <div class="card"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><b>Topic progress</b><span class="small muted">${s.done}/${s.total} lessons complete</span></div><div style="margin-top:10px">${bar(s.pct, s.complete)}</div>
      <p class="small muted" style="margin-bottom:0">A lesson counts as complete when you pass its quiz with at least ${PASS}% <i>and</i> finish all of its practice exercises.</p></div>`;
    if (t.children && t.children.length) html += `<h2>Subtopics</h2><div class="grid grid-2">${t.children.map(topicCard).join('')}</div>`;
    if (t.lessonObjs.length) html += `<h2>Lessons</h2>${lessonListHtml(t.lessonObjs)}`;
    html += `<h2>${t.exams && t.exams.length ? 'Exams for this part' : 'Assessed in'}</h2><div class="grid grid-2">${(t.exams && t.exams.length ? t.exams.map((e) => e.module) : mods.map((m) => m.id)).filter((mid) => moduleById[mid]).map(examCard).join('')}</div>`;
    render(html);
  }
  const projectsOnly = (n) => !ST[n].modules.length && ST[n].projects.length > 0;
  // project cards of a stage; required and optional ones apart, if the stage marks any
  function projectGroups(n, tag) {
    const group = (title, list) => (list.length ? `${tag ? `<${tag}>${title}</${tag}>` : `<div class="part-title">${title}</div>`}<div class="grid grid-2">${list.map(projectCard).join('')}</div>` : '');
    const list = ST[n].projects;
    return hasOptional(n) ? group('Required projects', list.filter((p) => p.required)) + group('Optional projects', list.filter((p) => !p.required)) : group('Projects', list);
  }
  function projectCard(p) {
    const s = projectStats(p);
    return `<a class="card mod-card" href="#/project/${p.id}"><div class="mc-top"><span class="eyebrow" style="margin:0">${esc(p.label || 'Project')}</span>${s.complete ? '<span class="badge ok">Complete</span>' : s.pct ? '<span class="badge accent">In progress</span>' : `<span class="badge">After ${esc(afterLabel(p))}</span>`}</div>
      <div class="mc-title">${esc(p.title)}</div><div class="small muted">${esc(p.tagline || '')}</div>${bar(s.pct, s.complete)}</a>`;
  }

  function viewModule(mid) {
    const m = moduleById[mid]; if (!m) return notFound();
    if (!guard(m.stage)) return;
    const s = moduleStats(m);
    const er = P.exams[mid];
    let html = `<div class="crumbs"><a href="#/">Dashboard</a> / <a href="#/stage/${m.stage}">Stage ${m.stage}</a> / Module ${m.num}</div>
      <div class="eyebrow">Module ${m.num}</div><h1>${esc(m.title)}</h1>
      <p><b>Practical outcome:</b> ${esc(m.outcome)}</p>
      <div class="card"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><b>Module progress</b><span class="small muted">${s.done}/${s.total} lessons · exam ${s.examPassed ? 'passed' : 'not passed'}</span></div><div style="margin-top:10px">${bar(s.pct, s.complete)}</div>
      <p class="small muted" style="margin-bottom:0">A lesson counts as complete when you pass its quiz with at least ${PASS}% <i>and</i> finish all of its practice exercises. The module is complete once every lesson is complete and you pass the module exam.</p></div>`;
    if (s.ready < s.total) html += `<div class="lock-note" style="margin-top:16px">⏳ ${s.ready === 0 ? 'This module\'s lessons are' : 'Some lessons in this module are'} being written and will arrive in a later content batch. The lesson plan is shown below.</div>`;
    html += `<h2>Lessons</h2><div class="card" style="padding:0"><ul class="lesson-list">${m.lessons.map((l) => {
      const st = lessonStatus(l); const r = P.lessons[l.id];
      const exDone = r ? (l.exerciseIds || []).filter((e) => r.exercises[e]).length : 0;
      const meta = l.ready ? `${r && r.quiz.best != null ? `<span class="badge ${r.quiz.passed ? 'ok' : 'bad'}">Quiz ${r.quiz.best}%</span>` : '<span class="badge">Quiz –</span>'}<span class="badge ${exDone === (l.exerciseIds || []).length ? 'ok' : ''}">Exercises ${exDone}/${(l.exerciseIds || []).length}</span>` : '<span class="badge">Coming soon</span>';
      const inner = `<span class="ln ${st === 'done' ? 'done' : st === 'started' ? 'started' : ''}">${st === 'done' ? '✓' : l.index + 1}</span><span class="lt"><span class="t">${esc(l.title)}</span><span class="s">${l.minutes ? `~${l.minutes} min · ` : ''}${esc(l.covers || '')}</span></span><span class="lm">${meta}</span>`;
      return `<li>${l.ready ? `<a class="lesson-row" href="#/lesson/${l.id}">${inner}</a>` : `<div class="lesson-row pending">${inner}</div>`}</li>`;
    }).join('')}</ul></div>
    <h2>Module examination</h2>
    <div class="card">${m.examReady ? `<p style="margin-top:0">A cumulative exam covering every lesson in this module, including coding and debugging challenges. It identifies your weak concepts and recommends lessons to revise. Pass mark: ${PASS}%.</p>
      ${er && er.attempts.length ? `<p class="small">Best score: <b>${er.best}%</b> · ${er.attempts.length} attempt(s) · ${er.passed ? '<span class="badge ok">Passed</span>' : '<span class="badge bad">Not passed yet</span>'}</p>` : ''}
      <div class="btn-row"><a class="btn primary" href="#/exam/${m.id}">${er && er.attempts.length ? 'Open exam' : 'Start exam'}</a></div>
      ${s.done < s.total ? '<p class="small muted">Tip: the exam is open at any time, but it is designed to be taken after completing all lessons.</p>' : ''}` : '<div class="lock-note">The module exam will be published together with this module\'s lessons.</div>'}</div>`;
    render(html);
  }

  /* ---------------------------------------------------------------- lesson */
  async function viewLesson(lid, sec) {
    const l = lessonById[lid]; if (!l) return notFound();
    if (!guard(l.stage)) return;
    const m = moduleById[l.module];
    const seq = ST[l.stage].seq;
    if (!l.ready) { render(`<div class="crumbs"><a href="${topicById[l.topic] ? '#/topic/' + l.topic : '#/module/' + m.id}">${esc(topicById[l.topic] ? topicById[l.topic].title : 'Module ' + m.num)}</a></div><h1>${esc(l.title)}</h1><div class="lock-note">⏳ This lesson is part of an upcoming content batch.</div>`); return; }
    render('<div class="empty">Loading lesson…</div>');
    let bundle;
    try { bundle = await loadModule(m.id); } catch (e) { render(`<div class="empty">Could not load lesson content: ${esc(e.message)}</div>`); return; }
    const L = bundle.lessons[lid];
    const rec = lessonRec(lid);
    if (!rec.opened) rec.opened = Date.now();
    P.last = `#/lesson/${lid}`; save();
    const prev = seq[seq.indexOf(l) - 1], next = seq[seq.indexOf(l) + 1];
    const secs = L.sections.map((s) => ({ id: s.id, title: s.title }));
    secs.push({ id: 'quiz', title: 'Knowledge Check' });
    const pl = lessonPlace(l);
    const crumbs = pl.topic
      ? `<a href="#/">Dashboard</a> / <a href="#/stage/${l.stage}">Stage ${l.stage}</a> / ${topicPath(pl.topic).map((x) => `<a href="#/topic/${x.id}">${esc(x.title)}</a>`).join(' / ')} / Lesson ${pl.n}`
      : `<a href="#/">Dashboard</a> / <a href="#/module/${m.id}">Module ${m.num}: ${esc(m.title)}</a> / Lesson ${l.index + 1}`;
    let html = `<div class="crumbs">${crumbs}</div>
      <div class="lesson-head"><div class="eyebrow">${esc(pl.label)} · Lesson ${pl.n} of ${pl.of}</div><h1>${esc(L.title)}</h1>
      <div class="lesson-meta">${L.minutes ? `<span class="badge">~${L.minutes} min</span>` : ''}${L.covers ? `<span class="badge">${esc(L.covers)}</span>` : ''}${pl.topic ? `<a class="badge" href="#/exam/${m.id}">✎ ${esc(examShort(m.id))} exam</a>` : ''}<span class="badge" id="lessonStatusBadge"></span></div></div>
      <nav class="section-nav" id="secNav">${secs.map((s, i) => `<a href="#/lesson/${lid}?sec=${s.id}" data-sec="${s.id}">${i + 1}. ${esc(s.title)}</a>`).join('')}</nav>`;
    L.sections.forEach((s, i) => {
      html += `<section class="lsec" id="sec-${s.id}"><h2><span class="num">${i + 1}</span>${esc(s.title)}</h2><div class="prose">${s.html}</div>`;
      if (s.id === 'exercises') html += `<div id="exList"></div>`;
      html += '</section>';
    });
    html += `<section class="lsec" id="sec-quiz"><h2><span class="num">${secs.length}</span>Knowledge Check</h2><div id="quizMount"></div></section>
      <div class="card" id="completionCard"></div>
      <div class="lesson-footer">${prev ? `<a class="btn" href="#/lesson/${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="btn ${next.ready ? '' : 'disabled'}" href="${next.ready ? '#/lesson/' + next.id : (topicById[next.topic] ? '#/topic/' + next.topic : '#/module/' + next.module)}">${esc(next.title)} →</a>` : ''}</div>`;
    render(html);
    enhanceCode(main);
    window.Widgets.mount(main);
    renderExercises($('#exList'), L.exercises, lid, { mode: 'lesson' });
    mountQuiz($('#quizMount'), L.quiz, { mode: 'lesson', lessonId: lid });
    updateCompletion(l);
    setupSectionNav();
    if (sec) { const t = document.getElementById('sec-' + sec); if (t) setTimeout(() => t.scrollIntoView(), 30); }
  }
  function updateCompletion(l) {
    const r = lessonRec(l.id);
    const exN = (l.exerciseIds || []).length, exDone = (l.exerciseIds || []).filter((e) => r.exercises[e]).length;
    const done = lessonComplete(l);
    const card = $('#completionCard'); if (!card) return;
    card.innerHTML = `<div class="completion-box"><div style="flex:1;min-width:220px"><b>${done ? '✅ Lesson complete' : 'Lesson completion'}</b>
      <div class="req ${r.quiz.passed ? 'met' : ''}"><span class="ic">${r.quiz.passed ? '✓' : ''}</span>Pass the knowledge check with at least ${PASS}%${r.quiz.best != null ? ` (best: ${r.quiz.best}%)` : ''}</div>
      <div class="req ${exDone === exN ? 'met' : ''}"><span class="ic">${exDone === exN ? '✓' : ''}</span>Complete all practice exercises (${exDone}/${exN})</div></div>
      ${done ? '<span class="badge ok">You can revisit this lesson any time</span>' : ''}</div>`;
    const b = $('#lessonStatusBadge');
    if (b) { b.className = 'badge ' + (done ? 'ok' : 'accent'); b.textContent = done ? 'Completed' : 'In progress'; }
    renderSidebar(currentRoute());
  }
  let secObserver = null;
  function setupSectionNav() {
    if (secObserver) secObserver.disconnect();
    const nav = $('#secNav'); if (!nav) return;
    nav.addEventListener('click', (e) => {
      const a = e.target.closest('a[data-sec]'); if (!a) return;
      e.preventDefault();
      const t = document.getElementById('sec-' + a.dataset.sec); if (t) t.scrollIntoView({ behavior: 'smooth' });
    });
    secObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          const id = en.target.id.replace('sec-', '');
          $$('a', nav).forEach((a) => a.classList.toggle('active', a.dataset.sec === id));
          const act = $(`a[data-sec="${id}"]`, nav); if (act) { const l = act.offsetLeft - nav.clientWidth / 2 + act.clientWidth / 2; nav.scrollTo({ left: l, behavior: 'smooth' }); }
        }
      });
    }, { rootMargin: '-120px 0px -65% 0px' });
    $$('.lsec').forEach((s) => secObserver.observe(s));
  }

  /* ---------------------------------------------------------------- exercises */
  function renderExercises(mount, exercises, ownerId, opts) {
    if (!mount) return;
    mount.innerHTML = exercises.map((ex, i) => {
      const key = `${ownerId}:${ex.id}`;
      const code = CODE[key] != null ? CODE[key] : (ex.starter || '');
      const levelCls = 'level-' + (ex.level || 'basic');
      if (ex.kind === 'rubric') {
        // self-assessed exercise: work offline, then tick every rubric item honestly
        const ticks = (opts.mode === 'lesson' && (lessonRec(ownerId).rubric || {})[ex.id]) || {};
        return `<div class="exercise" id="ex-${esc(ex.id)}" data-ex="${esc(ex.id)}">
        <div class="ex-head"><span class="badge ${levelCls}">Exercise ${i + 1} · ${esc(LEVEL[ex.level] || ex.level)}</span><span class="ex-title">${esc(ex.title)}</span>
        ${opts.mode === 'lesson' ? `<label class="done-toggle"><input type="checkbox" data-done disabled> Completed</label>` : ''}</div>
        <div class="ex-body"><div class="prose">${ex.prompt}</div>
          <div class="small muted" style="margin:8px 0 4px">Self-assessed with a rubric: do the work (on paper, in your editor or in a notebook), then tick each item it genuinely meets. Ticking every item completes the exercise.</div>
          <ul class="check-list rubric">${ex.rubric.map((r, k) => `<li><input type="checkbox" data-rubric="${k}" ${ticks[k] ? 'checked' : ''}><div>${r}</div></li>`).join('')}</ul>
          <div data-hints></div>
          <div class="btn-row">${ex.hints.length ? `<button class="btn small" data-a="hint">💡 Show hint 1 of ${ex.hints.length}</button>` : ''}${opts.mode === 'lesson' && ex.solution ? '<button class="btn small" data-a="solution">Show a model answer</button>' : ''}</div>
          <div data-solution hidden class="solution-box"><div class="prose">${ex.solution || ''}</div></div>
        </div></div>`;
      }
      return `<div class="exercise" id="ex-${esc(ex.id)}" data-ex="${esc(ex.id)}">
        <div class="ex-head"><span class="badge ${levelCls}">${opts.mode === 'exam' ? 'Challenge' : 'Exercise'} ${i + 1} · ${esc(LEVEL[ex.level] || ex.level)}</span><span class="ex-title">${esc(ex.title)}</span>
        ${opts.mode === 'lesson' ? `<label class="done-toggle"><input type="checkbox" data-done> Completed</label>` : '<span class="badge" data-cstatus>Not passed yet</span>'}</div>
        <div class="ex-body"><div class="prose">${ex.prompt}</div>
          <div class="ex-editor code" data-lang="python"><div class="code-bar"><span>Your solution</span>
            <button data-a="reset">Reset</button>${ex.check ? '<button data-a="check" class="run">✓ Run & check</button>' : '<button data-a="run" class="run">▶ Run</button>'}</div>
            <textarea class="editor" spellcheck="false" rows="${Math.min(22, Math.max(8, code.split('\n').length + 2))}">${esc(code)}</textarea></div>
          ${ex.check ? '<div class="small muted" style="margin-top:6px">“Run & check” runs your code and then automatic tests. Passing them marks the exercise complete.</div>' : '<div class="small muted" style="margin-top:6px">This exercise is self-assessed: compare your result with the expected behaviour described above, then tick “Completed”.</div>'}
          <div data-hints></div>
          <div class="btn-row">${ex.hints.length ? `<button class="btn small" data-a="hint">💡 Show hint 1 of ${ex.hints.length}</button>` : ''}${opts.mode === 'lesson' && ex.solution ? '<button class="btn small" data-a="solution">Show reference solution</button>' : ''}</div>
          <div data-solution hidden class="solution-box"><div class="prose">${ex.solution || ''}</div></div>
        </div></div>`;
    }).join('');
    exercises.forEach((ex) => {
      const el = $(`[data-ex="${CSS.escape(ex.id)}"]`, mount);
      const key = `${ownerId}:${ex.id}`;
      const ta = $('textarea.editor', el) || document.createElement('textarea');
      if (ex.kind !== 'rubric') { tabSupport(ta); ta.addEventListener('input', () => { CODE[key] = ta.value; saveCode(); }); }
      let hintsShown = 0;
      const doneBox = $('[data-done]', el);
      if (ex.kind === 'rubric' && opts.mode === 'lesson') {
        el.addEventListener('change', (e) => {
          const k = e.target.dataset.rubric; if (k == null) return;
          const rec = lessonRec(ownerId); rec.rubric = rec.rubric || {};
          const t = rec.rubric[ex.id] = rec.rubric[ex.id] || {};
          t[k] = e.target.checked;
          const all = ex.rubric.every((r, i) => t[i]);
          rec.exercises[ex.id] = all ? (rec.exercises[ex.id] || Date.now()) : false;
          if (doneBox) doneBox.checked = all;
          save(); updateCompletion(lessonById[ownerId]);
          if (all) toast('Exercise complete ✓');
        });
        if (doneBox) doneBox.checked = !!lessonRec(ownerId).exercises[ex.id];
      }
      if (doneBox && ex.kind !== 'rubric') {
        doneBox.checked = !!lessonRec(ownerId).exercises[ex.id];
        doneBox.addEventListener('change', () => { lessonRec(ownerId).exercises[ex.id] = doneBox.checked ? Date.now() : false; save(); updateCompletion(lessonById[ownerId]); });
      }
      if (opts.mode === 'exam') updateChallengeBadge(el, opts.examId, ex.id);
      el.addEventListener('click', async (e) => {
        const a = e.target.closest('[data-a]'); if (!a) return;
        const act = a.dataset.a;
        const editorBox = $('.ex-editor', el);
        if (act === 'reset') { if (confirm('Reset your code to the starter code?')) { ta.value = ex.starter || ''; CODE[key] = ta.value; saveCode(); } }
        if (act === 'run') runInto(editorBox, ta.value, null, a);
        if (act === 'check') {
          const res = await runInto(editorBox, ta.value, ex.check, a);
          if (res.checkOk) {
            if (opts.mode === 'lesson') { lessonRec(ownerId).exercises[ex.id] = Date.now(); if (doneBox) doneBox.checked = true; save(); updateCompletion(lessonById[ownerId]); toast('Exercise complete ✓'); }
            if (opts.mode === 'exam') { examRec(opts.examId).challenges[ex.id] = true; save(); updateChallengeBadge(el, opts.examId, ex.id); }
          } else if (opts.mode === 'exam' && !res.unavailable) { examRec(opts.examId).challenges[ex.id] = false; save(); updateChallengeBadge(el, opts.examId, ex.id); }
          if (res.unavailable && opts.mode === 'exam') offerSelfVerify(el, opts.examId, ex.id);
        }
        if (act === 'hint') {
          const box = $('[data-hints]', el);
          if (hintsShown < ex.hints.length) { box.insertAdjacentHTML('beforeend', `<div class="hint-box"><b>Hint ${hintsShown + 1}:</b> ${ex.hints[hintsShown]}</div>`); hintsShown++; enhanceCode(box); }
          a.textContent = hintsShown < ex.hints.length ? `💡 Show hint ${hintsShown + 1} of ${ex.hints.length}` : 'All hints shown';
          a.disabled = hintsShown >= ex.hints.length;
        }
        if (act === 'solution') {
          const sol = $('[data-solution]', el);
          if (sol.hidden) {
            if (!confirm('Seeing the solution before a genuine attempt short-circuits the learning.\n\nHave you tried it yourself and used the hints?')) return;
            sol.hidden = false; a.textContent = 'Hide reference solution'; enhanceCode(sol);
          } else { sol.hidden = true; a.textContent = 'Show reference solution'; }
        }
      });
    });
  }
  function updateChallengeBadge(el, examId, exId) {
    const b = $('[data-cstatus]', el); if (!b) return;
    const v = examRec(examId).challenges[exId];
    b.className = 'badge ' + (v ? 'ok' : v === false ? 'bad' : '');
    b.textContent = v ? (v === 'self' ? 'Self-verified' : 'Checks passed') : v === false ? 'Checks failing' : 'Not passed yet';
  }
  function offerSelfVerify(el, examId, exId) {
    if ($('[data-selfv]', el)) return;
    $('.ex-body', el).insertAdjacentHTML('beforeend', `<label class="done-toggle" data-selfv style="margin-top:10px"><input type="checkbox"> The in-browser runner is unavailable. I ran my solution locally and it meets every requirement.</label>`);
    $('[data-selfv] input', el).addEventListener('change', (e) => { examRec(examId).challenges[exId] = e.target.checked ? 'self' : undefined; save(); updateChallengeBadge(el, examId, exId); });
  }

  /* ---------------------------------------------------------------- quiz engine */
  const norm = (s) => String(s == null ? '' : s).replace(/\s+/g, '').replace(/^['"]|['"]$/g, '');
  function grade(q, ans) {
    if (q.type === 'input') return ans != null && q.accept.some((a) => norm(a) === norm(ans));
    return ans === q.answer;
  }
  function shuffle(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }

  /**
   * mountQuiz(container, questions, opts)
   * opts.mode: 'lesson' | 'exam' | 'review'
   */
  function mountQuiz(container, questions, opts) {
    let order = questions.slice();
    let answers = {};
    let result = null;
    const passMark = PASS;

    function header() {
      if (opts.mode === 'lesson') {
        const r = lessonRec(opts.lessonId);
        return `<div class="quiz-head"><p style="margin:0">${questions.length} questions · pass mark ${passMark}% · answers and explanations appear after you submit.</p>
          <span class="attempts">${r.quiz.attempts.length ? `Attempts: ${r.quiz.attempts.length} · Best: ${r.quiz.best}% ${r.quiz.passed ? '✅' : ''}` : 'Not attempted yet'}</span></div>`;
      }
      if (opts.mode === 'review') return `<p class="muted">These are questions you previously got wrong. Answer them correctly to clear them from your mistake list.</p>`;
      return '';
    }
    function draw() {
      const submitted = !!result;
      let html = header();
      if (submitted && opts.mode !== 'exam') {
        const pass = result.pct >= passMark;
        html += `<div class="score-banner ${pass || opts.mode === 'review' ? 'pass' : 'fail'}"><span class="big">${result.pct}%</span><div><b>${result.score} / ${result.total} correct.</b> ${opts.mode === 'review' ? `${result.score} mistake(s) cleared.` : pass ? 'Passed. Review the explanations below, including the ones you got right.' : `Below the ${passMark}% pass mark. Read the explanations, revisit the sections they point to, then retry.`}</div></div>`;
      }
      html += order.map((q, i) => {
        const ans = answers[q.id];
        const ok = submitted ? grade(q, ans) : null;
        const lessonTag = opts.mode !== 'lesson' && q.lesson && lessonById[q.lesson] ? `<span class="badge">${esc(lessonById[q.lesson].title)}</span>` : '';
        let body;
        if (q.type === 'input') {
          body = `<input class="q-input" data-q="${esc(q.id)}" placeholder="Type your answer exactly as Python would print it" value="${esc(ans || '')}" ${submitted ? 'disabled' : ''}>`;
          if (submitted) body += `<div class="small" style="margin-top:6px">Expected: <code>${esc(q.accept[0])}</code></div>`;
        } else {
          body = `<div class="opts">${q.options.map((o, k) => {
            let cls = ans === k ? 'sel' : '';
            if (submitted) { cls = 'locked'; if (k === q.answer) cls += ' is-answer'; else if (ans === k) cls += ' is-wrong'; }
            return `<label class="opt ${cls}"><input type="radio" name="q-${esc(q.id)}-${opts.uid}" data-q="${esc(q.id)}" value="${k}" ${ans === k ? 'checked' : ''} ${submitted ? 'disabled' : ''}><span class="otext">${o}</span></label>`;
          }).join('')}</div>`;
        }
        const explain = submitted ? `<div class="q-explain"><span class="verdict ${ok ? 'ok' : 'bad'}">${ok ? 'Correct.' : ans == null || ans === '' ? 'Not answered.' : 'Incorrect.'}</span> ${q.explain}</div>` : '';
        return `<div class="qcard ${submitted ? (ok ? 'correct' : 'wrong') : ''}"><div class="q-top"><span class="q-num">Q${i + 1}</span><span class="badge accent">${QTYPE[q.type] || q.type}</span>${lessonTag}</div><div class="q-prompt prose">${q.prompt}</div>${body}${explain}</div>`;
      }).join('');
      if (opts.mode === 'exam' && opts.afterQuestions) html += opts.afterQuestions;
      if (!submitted) {
        const answered = order.filter((q) => answers[q.id] != null && answers[q.id] !== '').length;
        html += `<div class="btn-row"><button class="btn primary" data-a="submit" ${answered < order.length ? 'disabled' : ''}>Submit answers</button><span class="small muted">${answered}/${order.length} answered</span></div>`;
      } else if (opts.mode === 'lesson') {
        html += `<div class="btn-row"><button class="btn primary" data-a="retry">Retry quiz</button><span class="small muted">Questions are reshuffled on each retry.</span></div>`;
      } else if (opts.mode === 'review') {
        html += `<div class="btn-row"><a class="btn primary" href="#/revision">Back to Revision Center</a></div>`;
      }
      container.innerHTML = html;
      enhanceCode(container);
      if (opts.mode === 'exam' && opts.onDraw) opts.onDraw(container, !!result);
    }
    function updateSubmitState() {
      const answered = order.filter((q) => answers[q.id] != null && answers[q.id] !== '').length;
      const btn = $('[data-a=submit]', container); if (btn) btn.disabled = answered < order.length;
      const lbl = btn && btn.nextElementSibling; if (lbl) lbl.textContent = `${answered}/${order.length} answered`;
    }
    container.addEventListener('change', (e) => {
      const t = e.target; if (!t.dataset.q || result) return;
      if (t.type === 'radio') {
        answers[t.dataset.q] = +t.value;
        $$(`input[name="${CSS.escape(t.name)}"]`, container).forEach((r) => r.closest('.opt').classList.toggle('sel', r.checked));
      }
      updateSubmitState();
    });
    container.addEventListener('input', (e) => { const t = e.target; if (t.classList.contains('q-input') && !result) { answers[t.dataset.q] = t.value; updateSubmitState(); } });
    container.addEventListener('click', (e) => {
      const a = e.target.closest('[data-a]'); if (!a || !container.contains(a)) return;
      if (a.dataset.a === 'submit') {
        const wrong = order.filter((q) => !grade(q, answers[q.id]));
        const score = order.length - wrong.length;
        result = { score, total: order.length, pct: Math.round((score / order.length) * 100), wrong: wrong.map((q) => q.id), correct: order.filter((q) => grade(q, answers[q.id])).map((q) => q.id) };
        if (opts.onSubmit) opts.onSubmit(result, order, answers);
        draw();
        container.scrollIntoView({ behavior: 'smooth' });
      }
      if (a.dataset.a === 'retry') { answers = {}; result = null; order = shuffle(questions); draw(); container.scrollIntoView({ behavior: 'smooth' }); }
    });
    if (opts.mode === 'lesson') {
      opts.onSubmit = (res) => {
        const r = lessonRec(opts.lessonId);
        r.quiz.attempts.push({ ts: Date.now(), score: res.score, total: res.total, pct: res.pct, wrong: res.wrong });
        r.quiz.best = Math.max(r.quiz.best || 0, res.pct);
        if (res.pct >= PASS) r.quiz.passed = true;
        recordMistakes(opts.lessonId, res, (qid) => opts.lessonId, 'quiz');
        save(); updateCompletion(lessonById[opts.lessonId]);
        toast(res.pct >= PASS ? `Passed with ${res.pct}% ✓` : `${res.pct}%: below the ${PASS}% pass mark. Review and retry.`);
      };
    }
    opts.uid = opts.uid || Math.random().toString(36).slice(2, 7);
    draw();
    return { getResult: () => result };
  }
  function recordMistakes(scope, res, lessonOf, source) {
    res.wrong.forEach((qid) => {
      const k = `${scope}::${qid}`;
      const m = P.mistakes[k] || { scope, qid, lesson: lessonOf(qid), count: 0, source, first: Date.now() };
      m.count++; m.last = Date.now(); m.resolved = false; P.mistakes[k] = m;
    });
    res.correct.forEach((qid) => { const k = `${scope}::${qid}`; if (P.mistakes[k] && !P.mistakes[k].resolved) { P.mistakes[k].resolved = true; P.mistakes[k].resolvedAt = Date.now(); } });
  }

  /* ---------------------------------------------------------------- exams */
  async function viewExam(mid) {
    const m = moduleById[mid]; if (!m) return notFound();
    if (!guard(m.stage)) return;
    const n = m.stage;
    if (!m.examReady) { render(`<div class="crumbs"><a href="#/stage/${n}">Stage ${n}</a></div><h1>${esc(examTitle(mid))}</h1><div class="lock-note">⏳ This exam will be published with the module's lessons.</div>`); return; }
    render('<div class="empty">Loading exam…</div>');
    const bundle = await loadModule(mid);
    const E = bundle.exam;
    const et = examTopicFor(mid);
    runExam({ E, examId: mid, title: examTitle(mid), crumbs: `<a href="#/">Dashboard</a> / <a href="#/stage/${n}">Stage ${n}</a> / ${et ? `<a href="#/topic/${et.id}">${esc(et.title)}</a>` : `<a href="#/module/${mid}">Module ${m.num}</a>`} / Exam` });
  }
  function runExam({ E, examId, title, crumbs }) {
    const rec = examRec(examId);
    const hist = rec.attempts.length ? `<p class="small">Attempts: ${rec.attempts.length} · Best: <b>${rec.best}%</b> ${rec.passed ? '<span class="badge ok">Passed</span>' : ''}</p>` : '';
    let html = `<div class="crumbs">${crumbs}</div><div class="eyebrow">Cumulative examination</div><h1>${esc(title)}</h1>
      <div class="prose">${(E.sections[0] && E.sections[0].html) || ''}</div>${hist}
      <div class="card"><div class="kv"><span class="muted">Questions</span><span>${E.quiz.length} (multiple choice, predict-the-output, debugging, scenarios, code interpretation)</span>
      <span class="muted">Coding challenges</span><span>${E.exercises.length}, automatically checked in your browser</span>
      <span class="muted">Pass mark</span><span>${PASS}% of all items (each challenge counts as one item)</span></div></div>
      <div id="examLast"></div>
      <h2>Part A · Questions</h2><div id="examMount"></div>`;
    render(html);
    if (rec.attempts.length) showExamReport($('#examLast'), rec.attempts[rec.attempts.length - 1], examId, true);
    const challengesHtml = `<h2>Part B · Coding & debugging challenges</h2><p class="muted">Solve each challenge and press “Run & check”. A challenge counts towards your score when its checks pass. Complete these <b>before</b> submitting the exam: submission grades Part A and Part B together.</p><div id="examChallenges"></div>`;
    const quiz = mountQuiz($('#examMount'), E.quiz, {
      mode: 'exam', afterQuestions: challengesHtml,
      onDraw: (container, submitted) => {
        const cm = $('#examChallenges', container);
        if (cm && !cm.dataset.done) { cm.dataset.done = '1'; renderExercises(cm, E.exercises, examId, { mode: 'exam', examId }); }
        if (submitted) {
          container.insertAdjacentHTML('beforeend', '<div class="btn-row"><button class="btn primary" data-a="retake">Retake exam</button></div>');
          $('[data-a=retake]', container).onclick = () => runExam({ E, examId, title, crumbs });
        }
      },
      onSubmit: (res, order) => {
        const ch = E.exercises.map((ex) => ({ id: ex.id, lesson: ex.lesson, ok: !!rec.challenges[ex.id] }));
        const total = res.total + ch.length;
        const score = res.score + ch.filter((c) => c.ok).length;
        const pct = Math.round((score / total) * 100);
        const per = {};
        order.forEach((q) => { if (!q.lesson) return; per[q.lesson] = per[q.lesson] || { right: 0, total: 0 }; per[q.lesson].total++; if (!res.wrong.includes(q.id)) per[q.lesson].right++; });
        ch.forEach((c) => { if (!c.lesson) return; per[c.lesson] = per[c.lesson] || { right: 0, total: 0 }; per[c.lesson].total++; if (c.ok) per[c.lesson].right++; });
        const weak = Object.entries(per).filter(([, v]) => v.right < v.total).sort((a, b) => (a[1].right / a[1].total) - (b[1].right / b[1].total)).map(([k]) => k);
        const attempt = { ts: Date.now(), score, total, pct, mcScore: res.score, mcTotal: res.total, challenges: ch, weak, per };
        rec.attempts.push(attempt);
        rec.best = Math.max(rec.best || 0, pct);
        if (pct >= PASS) rec.passed = true;
        rec.weak = weak;
        if (finalStageById[examId]) P.final[finalStageById[examId]] = { attempts: rec.attempts, best: rec.best, passed: rec.passed };
        recordMistakes(`${examId}-exam`, res, (qid) => (E.quiz.find((q) => q.id === qid) || {}).lesson, 'exam');
        save();
        renderSidebar(currentRoute());
        showExamReport($('#examLast'), attempt, examId, false);
        toast(pct >= PASS ? `Exam passed: ${pct}% ✓` : `Exam score ${pct}%. See your weak concepts.`);
        setTimeout(() => $('#examLast').scrollIntoView({ behavior: 'smooth' }), 50);
      },
    });
    return quiz;
  }
  function showExamReport(el, a, examId, isPrevious) {
    const pass = a.pct >= PASS;
    const weakHtml = a.weak.length ? `<p><b>Weak concepts, with the lessons to revise:</b></p><ul>${a.weak.map((lid) => { const l = lessonById[lid]; const v = a.per[lid]; return l ? `<li><a href="#/lesson/${lid}">${esc(l.title)}</a>: ${v.right}/${v.total} correct</li>` : ''; }).join('')}</ul>` : '<p>No weak concepts detected. Every lesson area was answered correctly.</p>';
    el.innerHTML = `<div class="score-banner ${pass ? 'pass' : 'fail'}"><span class="big">${a.pct}%</span><div><b>${isPrevious ? 'Last attempt' : 'Result'}: ${a.score}/${a.total}</b> (questions ${a.mcScore}/${a.mcTotal}, challenges ${a.challenges.filter((c) => c.ok).length}/${a.challenges.length}). ${pass ? 'Passed.' : `The pass mark is ${PASS}%.`}<div class="small muted">${fmtDate(a.ts)}</div></div></div>
      <div class="card">${weakHtml}${a.weak.length ? '<div class="btn-row"><a class="btn" href="#/revision">Open Revision Center</a></div>' : ''}</div>`;
  }

  async function viewFinal(n = 1) {
    if (!ST[n]) return notFound();
    if (!guard(n)) return;
    const st = ST[n]; const S = st.S;
    const ss = stageStats(n);
    const allDone = ss.modulesComplete === st.modules.length;
    const crumbs = `<a href="#/">Dashboard</a> / <a href="#/stage/${n}">Stage ${n}</a> / Final exam`;
    if (!ss.hasFinal) {
      render(`<div class="crumbs">${crumbs}</div><h1>No final exam</h1><p>Stage ${n} is assessed through its <a href="#/projects/${n}">projects</a>.</p>`);
      return;
    }
    // with "Preview locked stages" on, the final exam opens even before the module exams are passed (for checking content)
    if (!S.finalExamReady || !(allDone || previewOn() || ALL_STAGES_OPEN)) {
      const desc = S.finalDescription || (n === 1 ? 'The final exam combines everything in Stage 1: conceptual questions, Python code interpretation, debugging tasks, data structures and algorithms problems, Git and command-line exercises, HTTP and API scenarios, software design questions and practical coding assignments.' : `The final exam combines everything in Stage ${n}: conceptual questions, code reading, debugging tasks and integrative coding challenges.`);
      render(`<div class="crumbs">${crumbs}</div><div class="eyebrow">Stage assessment</div><h1>${esc(finalTitle(n))}</h1>
        <p>${esc(desc)}</p>
        <div class="lock-note">🔒 ${allDone || ALL_STAGES_OPEN ? 'The final exam is being written and will be published with the last content batch.' : `Locked until every lesson is complete and all ${st.modules.length} module exams are passed (${ss.modulesComplete}/${st.modules.length} done).`}</div>
        <p class="muted small">Passing the exam is necessary but not sufficient: the projects must also be completed and reviewed against their acceptance criteria before Stage ${n} counts as complete.</p>`);
      return;
    }
    const F = await loadFinal(n);
    P.final[n] = P.final[n] || { attempts: [], best: null, passed: false };
    runExam({ E: F, examId: st.finalId, title: finalTitle(n), crumbs });
  }
  /* content of a locked stage: show a lock page instead (unless previewing) */
  function guard(n) {
    if (stageUnlocked(n)) return true;
    render(`<div class="crumbs"><a href="#/">Dashboard</a> / <a href="#/stage/${n}">Stage ${n}</a></div><h1>Stage ${n}: ${esc(stageName(n))}</h1>
      <div class="lock-note">🔒 This stage is locked until Stage ${n - 1} is complete: all lessons and module exams, the final exam and all projects.</div>
      <p class="small muted">To look at the content anyway, turn on <a href="#/settings">Settings → Preview locked stages</a>.</p>`);
    return false;
  }

  /* ---------------------------------------------------------------- projects */
  function viewProjects(n) {
    if (!ST[n]) return notFound();
    if (!guard(n)) return;
    const list = ST[n].projects;
    render(`<div class="crumbs"><a href="#/">Dashboard</a> / <a href="#/stage/${n}">Stage ${n}</a> / Projects</div><div class="eyebrow">Stage ${n} · ${esc(stageName(n))}</div><h1>${ST[n].modules.length ? 'Cumulative Projects' : 'Projects'}</h1>
      <p class="muted">${ST[n].modules.length ? 'Progressive projects that combine everything in the stage.' : 'Real-world projects that combine everything you have learned.'} Track milestones, tick off acceptance criteria and sign off each project once it genuinely meets them. ${hasOptional(n) ? `The ${neededProjects(n).length} required projects complete Stage ${n}; the others are optional.` : `All projects are required to complete Stage ${n}.`}</p>
      ${hasOptional(n) ? projectGroups(n) : list.length ? `<div class="grid grid-2">${list.map(projectCard).join('')}</div>` : '<div class="card empty">This stage has no projects yet.</div>'}`, true);
  }
  function viewProject(pid) {
    const p = projectById[pid]; if (!p) return notFound();
    if (!guard(p.stage)) return;
    const r = projectRec(pid); const s = projectStats(p);
    const prereq = (p.after || []).filter((mid) => moduleById[mid]).map((mid) => { const m = moduleById[mid]; const done = moduleStats(m).complete; return `<a href="#/exam/${mid}" class="badge ${done ? 'ok' : ''}">${done ? '✓ ' : ''}${esc(examTitle(mid))}</a>`; }).join(' ');
    let html = `<div class="crumbs"><a href="#/">Dashboard</a> / <a href="#/projects/${p.stage}">Stage ${p.stage} Projects</a> / ${esc(p.label || '')}</div>
      <div class="eyebrow">${esc(p.label || 'Project')}${hasOptional(p.stage) ? (p.required ? ' · Required' : ' · Optional') : ''}</div><h1>${esc(p.title)}</h1>
      <p class="muted">${esc(p.tagline || '')}</p>
      <div class="card"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><b>Project progress</b><span class="badge ${s.complete ? 'ok' : 'accent'}">${s.complete ? 'Complete' : s.pct + '%'}</span></div><div style="margin-top:10px">${bar(s.pct, s.complete)}</div>
      ${prereq ? `<p class="small" style="margin-bottom:0">Recommended after: ${prereq}</p>` : ''}${(p.draws || []).length ? `<p class="small" style="margin-bottom:0">Draws on: ${p.draws.map((k) => `<a class="badge" href="#/stage/${k}">Stage ${k}: ${esc(stageName(k))}</a>`).join(' ')}</p>` : ''}</div>
      <div class="prose">${p.overview_html || ''}</div>`;
    if (p.requirements) html += `<h2>Requirements</h2><ul class="prose">${p.requirements.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
    if (p.body_html) html += `<div class="prose">${p.body_html}</div>`;
    html += `<h2>Milestones</h2><div class="card"><ul class="check-list">${(p.milestones || []).map((ms, i) => `<li><input type="checkbox" data-kind="milestones" data-k="${esc(ms.id)}" ${r.milestones[ms.id] ? 'checked' : ''}><div><b>${i + 1}. ${esc(ms.title)}</b>${ms.detail_html ? `<div class="prose small">${ms.detail_html}</div>` : ''}</div></li>`).join('')}</ul></div>`;
    html += `<h2>Acceptance criteria</h2><div class="card"><ul class="check-list">${(p.acceptance || []).map((c, i) => `<li><input type="checkbox" data-kind="criteria" data-k="${i}" ${r.criteria[i] ? 'checked' : ''}><div>${esc(c)}</div></li>`).join('')}</ul></div>`;
    if ((p.review || []).length) html += `<h2>Code review checklist</h2><div class="card"><ul class="check-list">${p.review.map((c, i) => `<li><input type="checkbox" data-kind="review" data-k="${i}" ${r.review[i] ? 'checked' : ''}><div>${esc(c)}</div></li>`).join('')}</ul></div>`;
    html += `<h2>Sign-off</h2><div class="card"><label class="done-toggle"><input type="checkbox" data-signoff ${r.signedOff ? 'checked' : ''}> I reviewed my project honestly against every criterion above, and it meets them.</label>
      <div class="field" style="margin-top:12px"><label class="small muted" for="repoUrl">Repository URL (optional)</label><input id="repoUrl" class="q-input" style="font-family:var(--font)" placeholder="https://github.com/you/project" value="${esc(r.repo || '')}"></div></div>`;
    render(html);
    enhanceCode(main);
    main.addEventListener('change', (e) => {
      const t = e.target;
      if (t.dataset.kind) { r[t.dataset.kind][t.dataset.k] = t.checked; save(); }
      if (t.hasAttribute('data-signoff')) {
        const st = projectStats(p);
        if (t.checked && (st.msDone < st.ms || st.crDone < st.cr || st.rvDone < st.rv)) { t.checked = false; toast('Tick every milestone, acceptance criterion and review item first.'); return; }
        r.signedOff = t.checked; save();
      }
      if (t.id === 'repoUrl') { r.repo = t.value.trim(); save(); }
      if (t.dataset.kind && !t.checked && r.signedOff) { r.signedOff = false; $('[data-signoff]').checked = false; save(); }
      const ns = projectStats(p);
      $('.card .badge', main).textContent = ns.complete ? 'Complete' : ns.pct + '%';
      $('.card .progress > span', main).style.width = ns.pct + '%';
    });
  }

  /* ---------------------------------------------------------------- revision center */
  function viewRevision(tab) {
    const om = openMistakes();
    const weak = weakLessons();
    const byLesson = {};
    om.forEach(([k, m]) => { const lid = m.lesson || '_'; (byLesson[lid] = byLesson[lid] || []).push([k, m]); });
    const history = Object.entries(P.mistakes).filter(([, m]) => m.resolved).sort((a, b) => (b[1].resolvedAt || 0) - (a[1].resolvedAt || 0));
    const completed = allLessons.filter(lessonComplete);
    tab = tab || 'mistakes';
    let html = `<div class="crumbs"><a href="#/">Dashboard</a> / Revision Center</div><div class="eyebrow">Revision Center</div><h1>Review, reinforce, revisit</h1>
      <p class="muted">Every incorrect answer from lesson quizzes and exams is tracked here until you get it right. Weak areas are detected from your quiz scores and exam results.</p>
      <div class="grid grid-4"><div class="card stat"><div class="num">${om.length}</div><div class="lbl">Open mistakes</div></div>
      <div class="card stat"><div class="num">${history.length}</div><div class="lbl">Mistakes cleared</div></div>
      <div class="card stat"><div class="num">${weak.length}</div><div class="lbl">Lessons to strengthen</div></div>
      <div class="card stat"><div class="num">${completed.length}</div><div class="lbl">Completed lessons</div></div></div>
      ${om.length ? `<div class="btn-row"><a class="btn primary" href="#/practice">↺ Practise my ${Math.min(om.length, 15)} open mistake${om.length > 1 ? 's' : ''}</a></div>` : ''}
      <div class="tabs">${[['mistakes', 'Open mistakes'], ['weak', 'Weak concepts'], ['done', 'Completed lessons'], ['history', 'Cleared history']].map(([k, t]) => `<button data-tab="${k}" class="${tab === k ? 'active' : ''}">${t}</button>`).join('')}</div><div id="revTab"></div>`;
    render(html);
    const pane = $('#revTab');
    const draw = (t) => {
      $$('.tabs button').forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
      if (t === 'mistakes') {
        pane.innerHTML = om.length ? Object.entries(byLesson).map(([lid, items]) => { const l = lessonById[lid]; return `<div class="card"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><b>${l ? esc(l.title) : 'Other'}</b>${l ? `<a class="small" href="#/lesson/${lid}">Revisit lesson →</a>` : ''}</div>${items.map(([k, m]) => `<div class="mistake"><div class="small muted">${m.source === 'exam' ? 'Exam' : 'Lesson quiz'} · ${esc(m.qid)} · wrong ${m.count}× · last ${fmtDate(m.last)}</div><div class="mp" data-prompt="${esc(k)}">…</div></div>`).join('')}</div>`; }).join('') : '<div class="card empty">No open mistakes. Answers you get wrong in quizzes and exams will appear here.</div>';
        hydratePrompts(pane);
      } else if (t === 'weak') {
        pane.innerHTML = weak.length ? `<div class="card" style="padding:0">${weak.map((w) => `<a class="lesson-row" href="#/lesson/${w.lesson.id}"><span class="ln started">↺</span><span class="lt"><span class="t">${esc(w.lesson.title)}</span><span class="s">${esc(w.why)}</span></span></a>`).join('')}</div>` : '<div class="card empty">No weak concepts detected yet. Quiz scores below 90%, wrong exam answers and open mistakes will flag lessons here.</div>';
      } else if (t === 'done') {
        pane.innerHTML = completed.length ? `<div class="card" style="padding:0">${completed.map((l) => `<a class="lesson-row" href="#/lesson/${l.id}"><span class="ln done">✓</span><span class="lt"><span class="t">${esc(l.title)}</span><span class="s">${esc(lessonPlace(l).label)} · best quiz ${P.lessons[l.id].quiz.best}%</span></span></a>`).join('')}</div>` : '<div class="card empty">Completed lessons will be listed here so you can revisit them at any time.</div>';
      } else {
        pane.innerHTML = history.length ? `<div class="card">${history.slice(0, 60).map(([k, m]) => `<div class="mistake"><div class="small muted">${lessonById[m.lesson] ? esc(lessonById[m.lesson].title) : ''} · ${esc(m.qid)} · was wrong ${m.count}× · cleared ${fmtDate(m.resolvedAt || m.last)}</div></div>`).join('')}</div>` : '<div class="card empty">Cleared mistakes will be listed here.</div>';
      }
    };
    $$('.tabs button').forEach((b) => b.addEventListener('click', () => draw(b.dataset.tab)));
    draw(tab);
  }
  function findQuestion(key) {
    const m = P.mistakes[key]; if (!m) return null;
    if (m.source === 'exam') {
      const mid = m.scope.replace(/-exam$/, '');
      if (finalStageById[mid]) { const f = finalBundles[finalStageById[mid]]; return f ? f.quiz.find((q) => q.id === m.qid) : null; }
      const b = bundles[mid]; return b && b.exam ? b.exam.quiz.find((q) => q.id === m.qid) : null;
    }
    const l = lessonById[m.scope]; if (!l) return null;
    const b = bundles[l.module]; return b && b.lessons[m.scope] ? b.lessons[m.scope].quiz.find((q) => q.id === m.qid) : null;
  }
  function neededModules(keys) {
    const set = new Set();
    keys.forEach((k) => { const m = P.mistakes[k]; if (!m) return; if (m.source === 'exam') set.add(m.scope.replace(/-exam$/, '')); else if (lessonById[m.scope]) set.add(lessonById[m.scope].module); });
    return Array.from(set).filter((mid) => moduleById[mid] || finalStageById[mid]);
  }
  const loadBundle = (id) => (finalStageById[id] ? loadFinal(finalStageById[id]) : loadModule(id));
  async function hydratePrompts(root) {
    const els = $$('[data-prompt]', root);
    await Promise.all(neededModules(els.map((e) => e.dataset.prompt)).map((mid) => loadBundle(mid).catch(() => null)));
    els.forEach((e) => { const q = findQuestion(e.dataset.prompt); e.innerHTML = q ? q.prompt : '<i>(question no longer available)</i>'; });
  }
  async function viewPractice() {
    const keys = openMistakes().sort((a, b) => b[1].count - a[1].count).slice(0, 15).map(([k]) => k);
    if (!keys.length) { location.hash = '#/revision'; return; }
    render('<div class="empty">Preparing your practice set…</div>');
    await Promise.all(neededModules(keys).map((mid) => loadBundle(mid).catch(() => null)));
    const items = keys.map((k) => ({ k, q: findQuestion(k) })).filter((x) => x.q);
    const qs = items.map(({ k, q }) => Object.assign({}, q, { id: k, lesson: P.mistakes[k].lesson }));
    render(`<div class="crumbs"><a href="#/">Dashboard</a> / <a href="#/revision">Revision Center</a> / Practice</div><h1>Practise your mistakes</h1><div id="pm"></div>`);
    mountQuiz($('#pm'), shuffle(qs), {
      mode: 'review',
      onSubmit: (res) => {
        res.wrong.forEach((k) => { const m = P.mistakes[k]; if (m) { m.count++; m.last = Date.now(); } });
        res.correct.forEach((k) => { const m = P.mistakes[k]; if (m) { m.resolved = true; m.resolvedAt = Date.now(); } });
        save(); renderSidebar(currentRoute());
      },
    });
  }

  /* ---------------------------------------------------------------- settings */
  function viewSettings() {
    const theme = (() => { try { return localStorage.getItem('aiea.theme') || 'system'; } catch (e) { return 'system'; } })();
    render(`<div class="crumbs"><a href="#/">Dashboard</a> / Settings</div><h1>Settings & Backup</h1>
      <div class="card"><h3 style="margin-top:0">Appearance</h3><div class="btn-row">${['system', 'light', 'dark'].map((t) => `<button class="btn ${theme === t ? 'primary' : ''}" data-theme="${t}">${t[0].toUpperCase() + t.slice(1)}</button>`).join('')}</div></div>
      <div class="card"><h3 style="margin-top:0">Your progress</h3><p class="muted">Progress is saved automatically in this browser (local storage). It survives restarts, but clearing browser data or switching browsers or computers will not carry it over. Export a backup now and then.</p>
      <div class="btn-row"><button class="btn primary" data-a="export">⬇ Export progress (.json)</button><label class="btn">⬆ Import progress<input type="file" accept="application/json,.json" hidden data-a="import"></label><button class="btn" data-a="reset" style="color:var(--bad)">Reset all progress</button></div>
      <p class="small muted">Started ${fmtDate(P.created)}. Includes quiz attempts, exercise completion, mistakes, exam results and project milestones. Your exercise code is stored separately and is included in the export.</p></div>
      ${ALL_STAGES_OPEN ? `<div class="card"><h3 style="margin-top:0">All stages are open</h3><p class="muted">Every stage whose lessons are published, and its final exam, can be opened in any order. A stage still counts as complete only when all its lessons and module exams, its final exam and all its projects (or those marked as required) are done, and the progress counters work exactly as before.</p></div>` : `<div class="card"><h3 style="margin-top:0">Preview locked stages</h3><p class="muted">Opens every implemented stage even before the previous one is complete, so you can look at upcoming content. Unlocking for real still follows the completion rules, and the stage progress counters are not affected.</p>
      <label class="done-toggle"><input type="checkbox" data-a="preview" ${previewOn() ? 'checked' : ''}> Preview locked stages</label></div>`}
      <div class="card"><h3 style="margin-top:0">Running Python</h3><p class="muted">Runnable examples and exercises execute in your browser with Pyodide (CPython compiled to WebAssembly), loaded on first use from cdn.jsdelivr.net. This needs an internet connection the first time. Everything else in the academy works offline.</p>
      <div class="btn-row"><button class="btn" data-a="warm">Load Python now</button><span class="small muted" id="warmStatus"></span></div></div>`);
    main.addEventListener('change', (e) => {
      if (e.target.dataset.a !== 'preview') return;
      try { if (e.target.checked) localStorage.setItem(PREVIEW_KEY, '1'); else localStorage.removeItem(PREVIEW_KEY); } catch (er) { /* ignore */ }
      toast(e.target.checked ? 'Locked stages can now be previewed' : 'Preview turned off'); renderSidebar(currentRoute()); updatePill();
    });
    main.addEventListener('click', async (e) => {
      const t = e.target.closest('[data-theme],[data-a]'); if (!t || t.dataset.a === 'preview') return;
      if (t.dataset.theme) {
        try { if (t.dataset.theme === 'system') localStorage.removeItem('aiea.theme'); else localStorage.setItem('aiea.theme', t.dataset.theme); } catch (er) { /* ignore */ }
        if (t.dataset.theme === 'system') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t.dataset.theme;
        viewSettings();
      }
      if (t.dataset.a === 'export') {
        const blob = new Blob([JSON.stringify({ progress: P, code: CODE, exported: new Date().toISOString() }, null, 2)], { type: 'application/json' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `academy-progress-${new Date().toISOString().slice(0, 10)}.json`; document.body.appendChild(a); a.click(); a.remove();
      }
      if (t.dataset.a === 'reset') { if (confirm('Delete ALL progress, quiz history, mistakes and saved exercise code? This cannot be undone.\n\nTip: export a backup first.')) { P = blank(); CODE = {}; save(); try { localStorage.removeItem(CODE_KEY); } catch (er) { /* ignore */ } toast('Progress reset'); route(); } }
      if (t.dataset.a === 'warm') { const s = $('#warmStatus'); s.textContent = 'Loading…'; try { await window.PyRunner.run('print(1)'); s.textContent = 'Python is ready ✓'; } catch (er) { s.textContent = 'Could not load: ' + er.message; } }
    });
    $('[data-a=import]').addEventListener('change', (e) => {
      const f = e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => { try { const d = JSON.parse(rd.result); const prog = d.progress || d; if (prog.version !== 1) throw new Error('Unrecognised file'); P = migrate(prog); if (d.code) { CODE = d.code; localStorage.setItem(CODE_KEY, JSON.stringify(CODE)); } save(); toast('Progress imported ✓'); renderSidebar(currentRoute()); } catch (er) { toast('Import failed: ' + er.message); } };
      rd.readAsText(f);
    });
  }

  function notFound() { render('<h1>Not found</h1><p><a href="#/">Back to the dashboard</a></p>'); }

  /* ======================================================= router */
  function currentRoute() {
    const h = location.hash.replace(/^#\/?/, '');
    const [path, query] = h.split('?');
    const parts = path.split('/').filter(Boolean);
    const params = new URLSearchParams(query || '');
    return [parts[0] || 'home', parts[1], params];
  }
  function route() {
    document.body.classList.remove('nav-open');
    const r = currentRoute();
    const [view, arg, params] = r;
    renderSidebar(r);
    updatePill();
    switch (view) {
      case 'home': return viewHome();
      case 'stage': { const n = +(arg || 1); return ST[n] && stageUnlocked(n) ? viewStage(n) : viewLockedStage(n); }
      case 'module': return viewModule(arg);
      case 'topic': return viewTopic(arg);
      case 'lesson': return viewLesson(arg, params.get('sec'));
      case 'exam': return viewExam(arg);
      case 'final-exam': return viewFinal(+(arg || 1));
      case 'projects': return viewProjects(+(arg || currentStage()));
      case 'project': return viewProject(arg);
      case 'revision': return viewRevision(params.get('tab'));
      case 'practice': return viewPractice();
      case 'settings': return viewSettings();
      default: return notFound();
    }
  }
  function updatePill() {
    const n = currentStage(); const ss = stageStats(n);
    $('#stagePill').textContent = ss.complete ? `Stage ${n} · Complete` : `Stage ${n} · ${ss.pct}%`;
  }
  function viewLockedStage(id) {
    const st = C.roadmap.find((s) => String(s.id) === String(id)); if (!st) return notFound();
    const impl = ST[st.id];
    let tree = '';
    if (impl && impl.topics.length) {
      // implemented: show the real topic tree with its lesson titles
      const node = (t) => `<li><b>${esc(t.title)}</b>${t.extra ? ' <span class="badge">Additional topic</span>' : ''}${t.lessonObjs.length ? `<ul>${t.lessonObjs.map((l) => `<li>${esc(l.title)}</li>`).join('')}</ul>` : ''}${(t.children || []).length ? `<ul>${t.children.map(node).join('')}</ul>` : ''}</li>`;
      tree = `<h2>What this stage covers</h2><p class="small muted">${impl.lessons.length} lessons in ${impl.modules.length} modules, ${impl.projects.length} projects and a final exam.</p><div class="card"><ol class="topic-tree">${impl.topics.map(node).join('')}</ol></div>`;
    } else if ((st.topics || []).length) {
      tree = `<h2>What this stage covers</h2><div class="card"><ol class="topic-tree">${st.topics.map((t) => `<li><b>${esc(t.title)}</b>${(t.children || []).length ? `<ul>${t.children.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}</li>`).join('')}</ol></div>`;
    }
    const prev = st.id - 1;
    const note = ALL_STAGES_OPEN
      ? '⏳ Lessons for this stage are being written.'
      : impl
      ? `🔒 Locked. Complete Stage ${prev} first: all lessons and module exams, the final exam and all projects.`
      : `🔒 Locked. Complete Stage ${prev} first. Lessons for this stage are being written.`;
    render(`<div class="crumbs"><a href="#/">Dashboard</a> / Stage ${st.id}</div><h1>Stage ${st.id}: ${esc(st.title)}</h1><p class="muted">${esc(impl ? impl.S.objective || st.summary : st.summary)}</p><div class="lock-note">${note}</div>${impl && !ALL_STAGES_OPEN ? '<p class="small muted">To look inside before then, turn on <a href="#/settings">Settings → Preview locked stages</a>.</p>' : ''}${tree}`);
  }
  // main re-render replaces listeners attached to main; reset by cloning node when route changes
  window.addEventListener('hashchange', () => {
    const fresh = main.cloneNode(false); main.parentNode.replaceChild(fresh, main);
    main = fresh; route();
  });

  $('#menuBtn').addEventListener('click', () => document.body.classList.toggle('nav-open'));
  $('#scrim').addEventListener('click', () => document.body.classList.remove('nav-open'));

  route();
})();
