/* ==========================================================
   Shared behaviour for every page, plus the renderer for
   each page type (set by <body data-page="...">).
   ========================================================== */
(() => {
  'use strict';

  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const page = document.body.dataset.page;
  const EMAIL = `${S.profile.emailUser}@${S.profile.emailDomain}`;
  const byId = Object.fromEntries(S.projects.map(p => [p.id, p]));

  /* ---------- toast ---------- */
  const toastEl = $('#toast');
  let toastT = 0;
  function toast(t) {
    if (!toastEl) return;
    toastEl.textContent = t; toastEl.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  /* ---------- theme ---------- */
  $('#themeBtn')?.addEventListener('click', () => {
    const dark = root.getAttribute('data-theme') === 'dark' ||
      (!root.getAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
    const next = dark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    document.dispatchEvent(new Event('themechange'));
  });

  /* ---------- mobile menu ---------- */
  const menuBtn = $('#menuBtn'), mobileNav = $('#mobileNav');
  function setMenu(open) {
    if (!menuBtn) return;
    menuBtn.setAttribute('aria-expanded', open);
    mobileNav.hidden = !open;
  }
  menuBtn?.addEventListener('click', () => setMenu(mobileNav.hidden));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', e => { if (mobileNav && !mobileNav.hidden && !e.target.closest('#mobileNav, #menuBtn')) setMenu(false); });

  /* ---------- email links (assembled here to deter scrapers) ---------- */
  $$('[data-email]').forEach(a => {
    a.href = `mailto:${EMAIL}`;
    if (a.dataset.email === 'text') a.textContent = EMAIL;
  });
  $$('[data-copy-email]').forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(EMAIL); toast('Email address copied'); }
    catch (e) { toast(EMAIL); }
  }));
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  /* ---------- helpers ---------- */
  const tone = id => `--c:var(--c-${id})`;
  const pic = p => `<div class="pic">${window.Art ? window.Art.draw(p.id) : ''}</div>`;
  const tile = p => `<a class="tile" href="project.html?p=${p.id}" data-cats="${p.cats.join(' ')}" style="${tone(p.cats[0])}">
      ${pic(p)}<h3>${p.title}</h3><p>${p.line}</p></a>`;
  const list = items => items && items.length ? `<ul>${items.map(x => `<li>${x}</li>`).join('')}</ul>` : '';

  /* ---------- home ---------- */
  if (page === 'home') {
    $('#featured').innerHTML = S.home.featured.map(id => byId[id]).filter(Boolean).map(tile).join('');
    $('#projectCount').textContent = S.projects.length;
    $('#nowList').innerHTML = S.now.map(n => `
      <li><a href="project.html?p=${n.project}" style="${tone(byId[n.project].cats[0])}"><span class="now-name">${n.label}</span>
        <span class="track" aria-hidden="true">${S.stages.map((_, i) => `<i class="${i < n.stage ? 'done' : i === n.stage ? 'here' : ''}"></i>`).join('')}</span>
        <span class="now-stage">${S.stages[n.stage]}</span></a></li>`).join('');
    adam();
  }

  // A small Adam: four instincts drawn as rings. He watches the cursor and gets hungry.
  function adam() {
    const box = $('#adam'); if (!box) return;
    const D = { hunger: 0.62, energy: 0.85, fear: 0.12, curiosity: 0.7 }, keys = Object.keys(D);
    const at = (r, deg) => [180 + r * Math.cos(deg * Math.PI / 180), 180 + r * Math.sin(deg * Math.PI / 180)].map(v => v.toFixed(1)).join(' ');
    const arc = i => `M${at(118, -90 + i * 90 + 7)}A118 118 0 0 1 ${at(118, i * 90 - 7)}`;
    const lab = [[270, 66, 'start'], [270, 306, 'start'], [90, 306, 'end'], [90, 66, 'end']];
    box.innerHTML = `<svg viewBox="0 0 360 360" aria-hidden="true">
      ${keys.map((k, i) => `<g style="--c:var(--${k})"><path class="ring-bg" d="${arc(i)}"/><path class="ring" data-k="${k}" pathLength="100" d="${arc(i)}"/>
        <text x="${lab[i][0]}" y="${lab[i][1]}" text-anchor="${lab[i][2]}">${k[0].toUpperCase() + k.slice(1)}</text></g>`).join('')}
      <g class="blob"><path class="inkf" d="M180 108c43 0 72 37 72 80 0 44-25 64-72 64s-72-20-72-64c0-43 29-80 72-80Z"/>
        <g class="eyes"><g class="pupils"><circle class="pf" cx="156" cy="176" r="13"/><circle class="pf" cx="204" cy="176" r="13"/><circle class="inkf" cx="160" cy="171.5" r="4"/><circle class="inkf" cx="208" cy="171.5" r="4"/></g></g></g></svg>`;
    const say = $('#adamSay'), pupils = $('.pupils', box), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const show = () => keys.forEach(k => { $(`[data-k="${k}"]`, box).style.strokeDasharray = `${(D[k] * 100).toFixed(1)} 200`; });
    let fed = 0;
    box.addEventListener('click', () => {
      D.hunger = Math.max(0.06, D.hunger - 0.28); D.curiosity = Math.min(1, D.curiosity + 0.1); fed++;
      say.textContent = D.hunger < 0.15 ? 'Full. Thank you!' : ['Nom.', 'More, please.', 'Tasty.'][fed % 3];
      box.classList.remove('nom'); void box.offsetWidth; box.classList.add('nom'); show();
    });
    if (!calm) {
      addEventListener('pointermove', e => {
        const r = box.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), l = Math.hypot(dx, dy) || 1, m = Math.min(13, l / 14);
        pupils.style.transform = `translate(${dx / l * m}px, ${dy / l * m}px)`;
      }, { passive: true });
      setInterval(() => {
        if (document.hidden) return;
        D.hunger = Math.min(1, D.hunger + 0.02); D.curiosity = Math.min(1, Math.max(0.3, D.curiosity + (Math.random() - 0.5) * 0.12)); D.energy = Math.max(0.4, D.energy - 0.006);
        if (D.hunger > 0.75) say.textContent = 'I’m hungry. Tap to feed me.';
        show();
      }, 1500);
    }
    show();
  }

  /* ---------- projects ---------- */
  if (page === 'projects') {
    const grid = $('#allProjects'), filters = $('#filters');
    grid.innerHTML = S.projects.map(tile).join('');
    filters.innerHTML = S.categories.map((c, i) => `<button class="chip-btn" type="button" aria-pressed="${i === 0}" data-cat="${c.id}">${i ? `<i style="${tone(c.id)}"></i>` : ''}${c.label}</button>`).join('');
    filters.addEventListener('click', e => {
      const b = e.target.closest('[data-cat]'); if (!b) return;
      $$('[data-cat]', filters).forEach(x => x.setAttribute('aria-pressed', x === b));
      const cat = b.dataset.cat;
      $$('.tile', grid).forEach(c => { c.hidden = !(cat === 'all' || c.dataset.cats.split(' ').includes(cat)); });
    });
  }

  /* ---------- single project ---------- */
  if (page === 'project') {
    const id = new URLSearchParams(location.search).get('p');
    const i = S.projects.findIndex(p => p.id === id);
    const mount = $('#project');
    if (i < 0) {
      mount.innerHTML = `<div class="page-head"><h1 class="page-title">Project not found</h1><p class="page-lede">That link may be out of date. <a href="projects.html">See all projects</a>.</p></div>`;
      return;
    }
    const p = S.projects[i];
    document.title = `${p.title} · Aysh Khan`;
    const sec = (t, inner) => inner ? `<section class="p-sec"><h2>${t}</h2>${inner}</section>` : '';
    const links = (p.links || []).map(l => `<a class="btn btn-sm" href="${l.url}"${l.url.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${l.label}</a>`).join('');
    const prev = S.projects[(i - 1 + S.projects.length) % S.projects.length];
    const next = S.projects[(i + 1) % S.projects.length];
    mount.innerHTML = `
      <div style="${tone(p.cats[0])}">
        <header class="project-head">
          <a class="back" href="projects.html">All projects</a>
          <h1 class="page-title">${p.title}</h1>
          <p class="page-lede">${p.line}</p>
        </header>
        <div class="lead">${pic(p)}</div>
        <dl class="brief">
          <div><dt>Problem</dt><dd>${p.brief.problem}</dd></div>
          <div><dt>What I built</dt><dd>${p.brief.built}</dd></div>
          <div><dt>Result</dt><dd>${p.brief.result}</dd></div>
        </dl>
        <div class="p-demo" id="demo"></div>
        <details class="more"><summary>Read the full story</summary>
          <div class="p-body">
            <p class="story-lede">${p.summary}</p>
            ${sec('The problem', p.problem ? `<p>${p.problem}</p>` : '')}
            ${sec('What I built', list(p.built))}
            ${sec('What happened', list(p.results))}
            <div class="p-charts" id="charts"></div>
            ${sec('What I learned', p.learned ? `<p>${p.learned}</p>` : '')}
            ${sec('Made with', `<p>${p.tags.join(', ')}. ${p.year}.</p>`)}
          </div>
        </details>
        ${links || p.privateNote ? `<div class="project-links">${links}${p.privateNote ? `<span class="note">${p.privateNote}</span>` : ''}</div>` : ''}
      </div>
      <nav class="p-nav" aria-label="More projects">
        <a href="project.html?p=${prev.id}"><small>Previous</small><span>${prev.title}</span></a>
        <a class="next" href="project.html?p=${next.id}"><small>Next</small><span>${next.title}</span></a>
      </nav>`;
    if (p.widget && window.Widgets) window.Widgets.mount(p, $('#demo'), $('#charts'));
  }

  /* ---------- about ---------- */
  if (page === 'about') {
    // career chart: one bar per role, placed on a shared month scale
    const m = v => { const [y, mo] = v.split('-').map(Number); return y * 12 + mo - 1; };
    const t0 = m('2021-07'), t1 = m('2027-03'), pct = v => (v - t0) / (t1 - t0) * 100;
    const rows = [
      ...S.experience.map(e => ({ ...e, title: e.role, sub: e.short || e.org, kind: 'work', body: list(e.points) })),
      ...S.education.map(e => ({ ...e, title: e.award.split(',')[0], sub: e.school, kind: 'study', body: `<p>${e.award}.</p><p>${e.note}</p>` })),
    ].sort((a, b) => m(b.from) - m(a.from));
    const years = [2022, 2023, 2024, 2025, 2026, 2027];
    $('#career').innerHTML = `
      <div class="c-axis" aria-hidden="true"><span></span><div>${years.map(y => `<i style="left:${pct(m(y + '-01'))}%">${y}</i>`).join('')}</div></div>
      ${rows.map(r => {
        const a = pct(m(r.from)), b = r.to ? pct(m(r.to) + 1) : 100;
        return `<details class="c-row ${r.kind}"><summary>
          <span class="c-name"><b>${r.title}</b><small>${r.sub}</small></span>
          <span class="c-track">${years.map(y => `<i class="c-line" style="left:${pct(m(y + '-01'))}%"></i>`).join('')}<i class="c-bar ${r.to ? '' : 'open'}" style="left:${a}%;width:${b - a}%"></i></span></summary>
          <div class="c-body"><p class="c-when">${r.dates}${r.place ? `, ${r.place}` : ''}</p>${r.short ? `<p>${r.org}</p>` : ''}${r.body}</div></details>`;
      }).join('')}`;

    $('#skillChart').innerHTML = S.skillMap.map(k => `<li><span>${k.name}</span><div>${k.projects.map(id => {
      const p = byId[id];
      return `<a href="project.html?p=${id}" style="${tone(p.cats[0])}" title="${p.title}" aria-label="${k.name}: ${p.title}"></a>`;
    }).join('')}</div></li>`).join('');
    $('#skillKey').innerHTML = S.categories.filter(c => c.id !== 'all').map(c => `<li><i style="${tone(c.id)}"></i>${c.label}</li>`).join('');
    $('#skills').innerHTML = S.skillGroups.map(g => `<div><dt>${g.name}</dt><dd>${g.items.join(', ')}</dd></div>`).join('');
    $('#awards').innerHTML = S.awards.map(a => `<li>${a}</li>`).join('');
    $('#languages').innerHTML = S.languages.map(l => `<li><b>${l.name}</b><span>${l.level}</span></li>`).join('');
  }
})();
