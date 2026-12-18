/* Interactive visual widgets: stepper (execution + memory), flow (diagram), slicer, predict. */
(function () {
  'use strict';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // tiny inline markdown: `code`, **bold**, *em*
  const inline = (s) => esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  const PALETTE = ['#6366f1', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#a855f7', '#14b8a6', '#ec4899', '#84cc16', '#f97316'];
  const colorFor = (id) => { const n = parseInt(String(id).replace(/\D/g, ''), 10) || 0; return PALETTE[(n - 1 + PALETTE.length) % PALETTE.length]; };
  const chip = (id) => `<span class="oid" style="background:${colorFor(id)}">${esc(id)}</span>`;
  const withChips = (s) => String(s).split(/(#\d+)/).map((part, i) => (i % 2 ? chip(part) : esc(part))).join('');

  function head(title, tag) {
    return `<div class="wcard-head"><span class="wtag">${esc(tag)}</span>${inline(title || '')}</div>`;
  }

  /* ---------------- stepper ---------------- */
  function stepper(el, cfg) {
    const lines = String(cfg.code || '').replace(/\n$/, '').split('\n');
    const steps = cfg.steps || [];
    let i = 0;
    el.innerHTML = `<div class="wcard">${head(cfg.title || 'Step through the code', 'Step-through')}
      <div class="wcard-body">
        <div class="stepper">
          <div><div class="st-code"></div><div class="st-out" aria-label="printed output"></div></div>
          <div class="st-state"></div>
        </div>
        <div class="st-note"></div>
        <div class="st-controls">
          <button class="btn small" data-a="reset" title="Restart">⏮</button>
          <button class="btn small" data-a="prev">◀ Back</button>
          <button class="btn small primary" data-a="next">Next ▶</button>
          <input type="range" min="0" max="${Math.max(steps.length - 1, 0)}" value="0" aria-label="step">
          <span class="small muted st-count"></span>
        </div>
      </div></div>`;
    const codeEl = el.querySelector('.st-code');
    const stateEl = el.querySelector('.st-state');
    const noteEl = el.querySelector('.st-note');
    const outEl = el.querySelector('.st-out');
    const range = el.querySelector('input[type=range]');
    const count = el.querySelector('.st-count');

    function render() {
      const s = steps[i] || {};
      const executed = new Set();
      for (let k = 0; k < i; k++) if (steps[k].line) executed.add(steps[k].line);
      codeEl.innerHTML = lines.map((ln, idx) => {
        const n = idx + 1;
        const cls = n === s.line ? 'cur' : executed.has(n) ? 'done' : '';
        return `<div class="st-line ${cls}"><span class="lno">${n}</span>${esc(ln) || ' '}</div>`;
      }).join('');
      const names = s.names || {};
      const objects = s.objects || {};
      const changed = new Set(s.changed || []);
      const rc = {};
      Object.values(names).forEach((v) => String(v).split(/[ ,]+/).forEach((id) => { if (id) rc[id] = (rc[id] || 0) + 1; }));
      Object.entries(objects).forEach(([oid, desc]) => { (String(desc).match(/#\d+/g) || []).forEach((ref) => { if (ref !== oid) rc[ref] = (rc[ref] || 0) + 1; }); });
      const frameTitle = s.frame || 'Names (global frame)';
      let html = `<h5>${esc(frameTitle)}</h5><div class="st-names">`;
      const nameEntries = Object.entries(names);
      html += nameEntries.length ? nameEntries.map(([n, id]) => `<div class="st-name"><span class="nm">${esc(n)}</span><span class="arrow">──▶</span>${withChips(id)}</div>`).join('') : '<div class="small muted">(no names yet)</div>';
      html += `</div><h5>Objects (heap memory)</h5><div class="st-objs">`;
      const objEntries = Object.entries(objects);
      html += objEntries.length ? objEntries.map(([oid, desc]) => {
        const str = String(desc); const sp = str.indexOf(' ');
        const ty = sp > 0 ? str.slice(0, sp) : str; const val = sp > 0 ? str.slice(sp + 1) : '';
        const refs = rc[oid] || 0;
        const garbage = refs === 0 && cfg.refcount !== false;
        return `<div class="st-obj ${garbage ? 'garbage' : ''} ${changed.has(oid) ? 'changed' : ''}">${chip(oid)}<span class="ty">${esc(ty)}</span><span>${withChips(val)}</span>${cfg.refcount === false ? '' : `<span class="rc">refs: ${refs}${garbage ? ' · unreachable' : ''}</span>`}</div>`;
      }).join('') : '<div class="small muted">(no objects yet)</div>';
      html += '</div>';
      stateEl.innerHTML = html;
      noteEl.innerHTML = inline(s.note || '');
      let out = '';
      for (let k = 0; k <= i; k++) if (steps[k] && steps[k].out != null) out += steps[k].out + '\n';
      outEl.innerHTML = out ? esc(out.replace(/\n$/, '')) : '<span style="color:#5c6776">printed output appears here</span>';
      range.value = i;
      count.textContent = `Step ${i + 1} of ${steps.length}`;
      el.querySelector('[data-a=prev]').disabled = i === 0;
      el.querySelector('[data-a=next]').disabled = i >= steps.length - 1;
    }
    el.addEventListener('click', (e) => {
      const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'next' && i < steps.length - 1) i++;
      if (a.dataset.a === 'prev' && i > 0) i--;
      if (a.dataset.a === 'reset') i = 0;
      render();
    });
    range.addEventListener('input', () => { i = +range.value; render(); });
    render();
  }

  /* ---------------- flow diagram ---------------- */
  const ARROW = '<svg width="14" height="22" viewBox="0 0 14 22"><path d="M7 0v18M2 13l5 6 5-6" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  function flow(el, cfg) {
    const nodes = cfg.nodes || [];
    el.innerHTML = `<div class="wcard">${head(cfg.title || 'Flow', 'Interactive diagram')}<div class="wcard-body">
      <div class="flow-hint">Click any box to see what happens at that stage.</div>
      <div class="flow">${nodes.map((n, idx) => {
        const kind = n.kind || 'step';
        const arrow = idx < nodes.length - 1 ? `<div class="flow-arrow">${ARROW}${n.edge ? `<div>${inline(n.edge)}</div>` : ''}</div>` : '';
        return `<div class="flow-node kind-${esc(kind)}" tabindex="0"><div class="fl">${kind !== 'step' ? `<span class="k">${esc(kind)}</span>` : ''}<span>${inline(n.label)}</span></div><div class="fd">${inline(n.detail || '')}</div></div>${arrow}`;
      }).join('')}</div></div></div>`;
    el.querySelectorAll('.flow-node').forEach((node) => {
      const toggle = () => node.classList.toggle('open');
      node.addEventListener('click', toggle);
      node.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    });
  }

  /* ---------------- slicer ---------------- */
  function sliceIdx(len, start, stop, step) {
    if (step === 0) throw new Error('ValueError: slice step cannot be zero');
    const lower = step > 0 ? 0 : -1, upper = step > 0 ? len : len - 1;
    const norm = (v, def) => {
      if (v === null) return def;
      if (v < 0) { v += len; if (v < lower) v = lower; } else if (v > upper) v = upper;
      return v;
    };
    const s = norm(start, step < 0 ? upper : lower), e = norm(stop, step < 0 ? lower : upper);
    const out = [];
    if (step > 0) for (let k = s; k < e; k += step) out.push(k);
    else for (let k = s; k > e; k += step) out.push(k);
    return out;
  }
  function slicer(el, cfg) {
    const isStr = typeof cfg.seq === 'string';
    const items = isStr ? cfg.seq.split('') : cfg.seq;
    const name = cfg.name || (isStr ? 'text' : 'items');
    const repr = (v) => (typeof v === 'string' ? `'${v}'` : String(v));
    const seqRepr = isStr ? `'${cfg.seq}'` : `[${items.map(repr).join(', ')}]`;
    const presets = cfg.presets || ['1:4', ':3', '-3:', '::2', '::-1', '1:-1'];
    el.innerHTML = `<div class="wcard">${head(cfg.title || 'Slicing playground', 'Try it')}<div class="wcard-body">
      <div class="small muted" style="font-family:var(--mono)">${esc(name)} = ${esc(seqRepr)}</div>
      <div class="slicer-seq">${items.map((v, k) => `<div class="sl-cell" data-k="${k}"><span class="order"></span><span class="v">${esc(isStr ? (v === ' ' ? '␣' : v) : repr(v))}</span><span class="i">${k}</span><span class="i">${k - items.length}</span></div>`).join('')}</div>
      <div class="slicer-inputs">${esc(name)}[
        <label>start<input data-f="start" placeholder="(blank)"></label> :
        <label>stop<input data-f="stop" placeholder="(blank)"></label> :
        <label>step<input data-f="step" placeholder="(blank)"></label> ]
      </div>
      <div class="slicer-presets">${presets.map((p) => `<button class="btn small" data-p="${esc(p)}">[${esc(p)}]</button>`).join('')}</div>
      <div class="slicer-expr"></div>
      <div class="small muted" style="margin-top:8px">Top row of small numbers: positive index. Bottom row: negative index. The small purple numbers show the order in which elements are picked.</div>
    </div></div>`;
    const inputs = {}; el.querySelectorAll('input[data-f]').forEach((inp) => { inputs[inp.dataset.f] = inp; });
    const exprEl = el.querySelector('.slicer-expr');
    function parse(v) { v = v.trim(); if (v === '') return null; if (!/^-?\d+$/.test(v)) return NaN; return parseInt(v, 10); }
    function update() {
      const st = parse(inputs.start.value), sp = parse(inputs.stop.value), sg = parse(inputs.step.value);
      const txt = `${name}[${inputs.start.value.trim()}:${inputs.stop.value.trim()}${inputs.step.value.trim() !== '' ? ':' + inputs.step.value.trim() : ''}]`;
      el.querySelectorAll('.sl-cell').forEach((c) => { c.classList.remove('on'); c.querySelector('.order').textContent = ''; });
      if ([st, sp, sg].some((x) => Number.isNaN(x))) { exprEl.textContent = `${txt}\n# use whole numbers (or leave blank)`; return; }
      let idx;
      try { idx = sliceIdx(items.length, st, sp, sg === null ? 1 : sg); } catch (err) { exprEl.textContent = `${txt}\n${err.message}`; return; }
      idx.forEach((k, order) => { const c = el.querySelector(`.sl-cell[data-k="${k}"]`); if (c) { c.classList.add('on'); c.querySelector('.order').textContent = order + 1; } });
      const picked = idx.map((k) => items[k]);
      const res = isStr ? `'${picked.join('')}'` : `[${picked.map(repr).join(', ')}]`;
      exprEl.textContent = `>>> ${txt}\n${res}`;
    }
    function setPreset(p) {
      const parts = p.split(':');
      inputs.start.value = parts[0] || ''; inputs.stop.value = parts[1] || ''; inputs.step.value = parts[2] || '';
      update();
    }
    el.querySelectorAll('input[data-f]').forEach((inp) => inp.addEventListener('input', update));
    el.querySelectorAll('[data-p]').forEach((b) => b.addEventListener('click', () => setPreset(b.dataset.p)));
    setPreset(cfg.initial || presets[0]);
  }

  /* ---------------- predict (inline self-check) ---------------- */
  function predict(el, cfg) {
    const opts = cfg.options || [];
    el.innerHTML = `<div class="wcard">${head(cfg.title || 'Predict the output', 'Predict')}<div class="wcard-body">
      ${cfg.code ? `<div class="code"><pre><code>${esc(String(cfg.code).replace(/\n$/, ''))}</code></pre></div>` : ''}
      ${cfg.question ? `<p>${inline(cfg.question)}</p>` : ''}
      <div class="opts">${opts.map((o, k) => `<button class="opt" data-k="${k}" style="text-align:left"><span class="otext" style="font-family:${cfg.mono === false ? 'inherit' : 'var(--mono)'}">${inline(String(o))}</span></button>`).join('')}</div>
      <div class="q-explain" hidden></div></div></div>`;
    const ex = el.querySelector('.q-explain');
    el.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => {
      const k = +b.dataset.k;
      el.querySelectorAll('.opt').forEach((o) => { o.classList.remove('is-answer', 'is-wrong'); });
      el.querySelector(`.opt[data-k="${cfg.answer}"]`).classList.add('is-answer');
      if (k !== cfg.answer) b.classList.add('is-wrong');
      ex.hidden = false;
      ex.innerHTML = `<span class="verdict ${k === cfg.answer ? 'ok' : 'bad'}">${k === cfg.answer ? 'Correct.' : 'Not quite.'}</span> ${inline(cfg.explain || '')}`;
    }));
  }

  const REGISTRY = { stepper, flow, slicer, predict };
  window.Widgets = {
    mount(root) {
      root.querySelectorAll('.widget[data-widget]').forEach((el) => {
        if (el.dataset.mounted) return;
        el.dataset.mounted = '1';
        let cfg = {};
        try { cfg = JSON.parse(el.dataset.config || '{}'); } catch (e) { el.textContent = 'Widget config error'; return; }
        const fn = REGISTRY[el.dataset.widget];
        if (fn) { try { fn(el, cfg); } catch (e) { el.textContent = 'Widget error: ' + e.message; } }
      });
    },
    sliceIdx,
  };
})();
