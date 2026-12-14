{
const D = window.PORTFOLIO || {};
const P = D.profile || {};
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KIND = {
  education: { label: 'Education', c: 'var(--blue)' },
  work: { label: 'Work', c: 'var(--red)' },
  project: { label: 'Project', c: 'var(--amber)' },
  life: { label: 'Life', c: 'var(--green)' }
};
const kind = k => KIND[k] || KIND.life;
const roleColors = ['var(--red)', 'var(--blue)', 'var(--amber)', 'var(--green)'];

/* ---------- profile ---------- */
document.title = P.name ? `${P.name} portfolio` : 'Personal portfolio';
$('brand').textContent = P.name || 'Portfolio';
$('name').textContent = P.heroName || P.name || '';
$('headline').innerHTML = (P.headline || '').split(/\n\n+/).map(t => `<p>${esc(t)}</p>`).join('');
$('loc').textContent = P.location || '';
const resumeLink = $('resume');
if (P.resume) { resumeLink.href = P.resume; resumeLink.target = '_blank'; resumeLink.rel = 'noopener'; resumeLink.hidden = false; }
const linkHtml = (P.links || []).map(l => `<a class="ghost" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('');
$('links').innerHTML = linkHtml;
$('aboutText').innerHTML = (P.about || []).map(p => `<p>${esc(p)}</p>`).join('');
const SKILL_LOGOS = { Python: 'python', 'Power BI': 'powerbi', pandas: 'pandas', 'scikit-learn': 'scikitlearn', Excel: 'microsoftexcel', MySQL: 'mysql', SQLite: 'sqlite', Git: 'git', Jira: 'jira', Tableau: 'tableau', R: 'r' };
$('skills').innerHTML = (P.skills || []).map(s => {
  const slug = SKILL_LOGOS[s];
  return slug
    ? `<li class="logo" title="${esc(s)}"><img src="photos/logos/${slug}.svg" alt="${esc(s)}" onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:this.alt}))"></li>`
    : `<li>${esc(s)}</li>`;
}).join('');
const featGrid = $('featGrid');
featGrid.innerHTML = (D.featured || []).map(f => `<article class="feat">
  <div class="feat-img">${f.image ? `<img src="${esc(f.image)}" alt="">` : `<span>${esc(String(f.meta).split(' · ')[0])}</span>`}</div>
  <h3>${esc(f.title)}</h3>
  <p class="feat-meta">${esc(f.meta)}</p>
  <p class="feat-sum">${esc(f.summary)}</p>
</article>`).join('');
const featStep = () => { const c = featGrid.firstElementChild; return c ? c.offsetWidth + 20 : 300; };
const featDlg = $('featDlg');
const featBody = $('featDlgBody');
function openFeat(i) {
  const f = (D.featured || [])[i]; if (!f) return;
  const paras = String(f.detail || f.summary || '').split(/\n\n+/).map(t => `<p>${esc(t)}</p>`).join('');
  featDlg.classList.remove('paper-dlg');
  if (f.paper) { openPaper(f); return; }
  featBody.innerHTML = `${f.image ? `<div class="feat-dlg-img"><img src="${esc(f.image)}" alt=""></div>` : ''}
    <div class="feat-dlg-text"><p class="feat-meta">${esc(f.meta)}</p><h2>${esc(f.title)}</h2>${paras}</div>`;
  featDlg.showModal();
}
function openPaper(f) {
  let page = 1;
  const paras = String(f.detail || f.summary || '').split(/\n\n+/).map(t => `<p>${esc(t)}</p>`).join('');
  featBody.innerHTML = `<div class="paper-view">
    <div class="paper-main">
    <div class="paper-page"><img alt="${esc(f.title)}"></div>
    <div class="paper-bar"><button class="paper-arrow" id="pPrev" type="button" aria-label="Previous page">&#8592;</button><button class="paper-arrow" id="pNext" type="button" aria-label="Next page">&#8594;</button><span class="pg"></span></div>
    </div>
    <aside class="paper-side"><p class="feat-meta">${esc(f.meta)}</p><h2>${esc(f.title)}</h2>${paras}</aside>
  </div>`;
  const img = featBody.querySelector('.paper-page img'), pg = featBody.querySelector('.pg');
  const prev = $('pPrev'), next = $('pNext');
  const show = () => {
    img.src = `${f.paper}-${String(page).padStart(2, '0')}.jpg`;
    pg.textContent = `Page ${page} of ${f.pages}`;
    prev.disabled = page <= 1; next.disabled = page >= f.pages;
  };
  prev.onclick = () => { if (page > 1) { page--; show(); } };
  next.onclick = () => { if (page < f.pages) { page++; show(); } };
  show();
  featDlg.classList.add('paper-dlg');
  featDlg.showModal();
}
const featCards = [...featGrid.children];
featCards.forEach((c, i) => { c.tabIndex = 0; c.setAttribute('role', 'button'); });
featGrid.addEventListener('click', e => { const c = e.target.closest('.feat'); if (c) openFeat(featCards.indexOf(c)); });
featGrid.addEventListener('keydown', e => { const c = e.target.closest('.feat'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openFeat(featCards.indexOf(c)); } });
$('featX').onclick = () => featDlg.close();
featDlg.addEventListener('click', e => { if (e.target === featDlg) featDlg.close(); });
$('featPrev').onclick = () => featGrid.scrollBy({ left: -featStep(), behavior: 'smooth' });
$('featNext').onclick = () => featGrid.scrollBy({ left: featStep(), behavior: 'smooth' });
$('footName').textContent = P.name || '';
$('footTag').textContent = P.tagline || '';
$('footCopy').textContent = `© ${new Date().getFullYear()} ${P.name || ''}`;
const FOOT_ICONS = {
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  LinkedIn: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
  GitHub: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>'
};
const footItems = [
  ...(P.email ? [{ label: P.email, url: 'mailto:' + P.email, icon: FOOT_ICONS.mail }] : []),
  ...(P.links || []).map(l => ({ label: l.label, url: l.url, icon: FOOT_ICONS[l.label] || '' }))
];
$('footLinks').innerHTML = footItems.map(i => `<a href="${esc(i.url)}"${i.url.startsWith('mailto:') ? '' : ' target="_blank" rel="noopener"'}>${i.icon}<span>${esc(i.label)}</span></a>`).join('');

/* ---------- roles ---------- */
$('rolesGrid').innerHTML = (D.roles || []).map((r, i) => `
  <article class="role" style="--c:${roleColors[i % 4]}">
    <h3>${esc(r.title)}</h3>
    <p class="f">${esc(r.focus)}</p>
    <p>${esc(r.why)}</p>
  </article>`).join('');

/* ---------- experience ---------- */
$('expList').innerHTML = (D.experience || []).map(e => `
  <li>
    <div class="when">${esc(e.start)}${e.end ? "–" + esc(e.end) : ""}</div>
    <div>
      <h3>${esc(e.role)}</h3>
      <p class="org">${esc(e.org)}</p>
      <p>${esc(e.summary)}</p>
      ${(e.highlights || []).length ? `<ul>${e.highlights.map(h => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}
    </div>
  </li>`).join('');

/* ---------- projects ---------- */
const projects = D.projects || [];
const tags = ['All', ...new Set(projects.flatMap(p => p.tags || []))];
let tagSel = 'All';
function renderProjects() {
  $('filters').innerHTML = tags.map(t => `<button type="button" data-tag="${esc(t)}" aria-pressed="${t === tagSel}">${esc(t)}</button>`).join('');
  $('projGrid').innerHTML = projects.filter(p => tagSel === 'All' || (p.tags || []).includes(tagSel)).map(p => `
    <article class="proj">
      <span class="yr">${esc(p.year)}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      ${p.link ? `<p><a href="${esc(p.link)}" target="_blank" rel="noopener">View project</a></p>` : ''}
      <div class="tags">${(p.tags || []).map(t => `<span>${esc(t)}</span>`).join('')}</div>
    </article>`).join('');
}
$('filters').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  tagSel = b.dataset.tag; renderProjects();
});
renderProjects();

/* ---------- life timeline (Story tab, horizontal) ---------- */
const tl = D.timeline || [];
const hline = $('hline');
const GCOL = ['#4285F4', '#EA4335', '#FBBC05', '#34A853'];
const tlPast = tl.filter(t => +String(t.date).slice(0, 4) <= new Date().getFullYear()).slice().reverse();
hline.innerHTML = tlPast.map((t, i) => `
  <li class="hitem" style="--c:${GCOL[i % 4]}">
    <div class="pic">${t.photo
      ? `<img src="${esc(t.photo)}" alt="${esc(t.alt || t.title)}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'ph',textContent:'${esc(t.date)}'}))">`
      : `<div class="ph" aria-hidden="true">${esc(t.date)}</div>`}</div>
    <div class="dt">${esc(t.date)}</div>
    <span class="k">${kind(t.kind).label}</span>
    <h3>${esc(t.title)}</h3>
    <p>${esc(t.note)}</p>
  </li>`).join('');
const track = $('htrack');
const stepW = () => { const it = hline.querySelector('.hitem'); return it ? it.offsetWidth + 20 : 300; };
$('hPrev').addEventListener('click', () => track.scrollBy({ left: -stepW(), behavior: 'smooth' }));
$('hNext').addEventListener('click', () => track.scrollBy({ left: stepW(), behavior: 'smooth' }));
track.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') { e.preventDefault(); track.scrollBy({ left: stepW(), behavior: 'smooth' }); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); track.scrollBy({ left: -stepW(), behavior: 'smooth' }); }
});

/* ---------- goals state ---------- */
const KEY = 'portfolio.goals.v1';
const clone = o => JSON.parse(JSON.stringify(o));
let goals;
try { goals = JSON.parse(localStorage.getItem(KEY)); } catch (e) { goals = null; }
if (!Array.isArray(goals)) goals = clone(D.goals || []);
const hist = [];
function commit(next) {
  hist.push(clone(goals)); if (hist.length > 30) hist.shift();
  goals = next; persist(); renderGoals(); drawMetro();
}
function persist() { try { localStorage.setItem(KEY, JSON.stringify(goals)); } catch (e) {} }

/* ---------- metro map (hero picture) ---------- */
const svg = $('metro');
const lanes = ['education', 'work', 'project', 'life'];
function drawMetro() {
  const pts = tl.map(t => ({ ...t }));
  const nextGoal = goals.find(g => g.horizon === 'now') || goals.find(g => g.horizon === 'next');
  if (nextGoal) {
    // Place the goal dot at the first timeline entry dated in or after the goal's due year.
    const gy = +String(nextGoal.due || '').slice(0, 4);
    const at = pts.findIndex(t => +String(t.date).slice(0, 4) >= gy);
    const nextPt = { date: 'Next', kind: 'project', title: nextGoal.title, next: true };
    if (at < 0) pts.push(nextPt); else pts.splice(at, 0, nextPt);
  }
  const GAP = 200, X0 = 40, LINE_Y = 56, CHARS = 22;
  const W = X0 + (pts.length - 1) * GAP + 240;
  const H = 200;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('height', H);
  svg.style.width = W + 'px';
  const P2 = pts.map((p, i) => ({ ...p, x: X0 + i * GAP }));
  const wrap = str => {
    const lines = []; let cur = '';
    for (const w of String(str).split(/\s+/)) {
      if ((cur + ' ' + w).trim().length > CHARS && cur) { lines.push(cur); cur = w; }
      else cur = (cur + ' ' + w).trim();
    }
    if (cur) lines.push(cur);
    return lines.slice(0, 3);
  };
  const line = `<line x1="${X0}" x2="${P2[P2.length - 1].x}" y1="${LINE_Y}" y2="${LINE_Y}" stroke="var(--ink)" stroke-width="1"${P2[P2.length - 1].next ? '' : ''}/>`;
  const st = P2.map(p => {
    const lines = wrap(p.title);
    return `
    <circle cx="${p.x}" cy="${LINE_Y}" r="${p.next ? 6 : 5}" fill="${p.next ? 'var(--gold)' : 'var(--ink)'}"${p.next ? ' stroke="var(--ink)" stroke-width="1"' : ''}/>
    <text class="yr" x="${p.x - 5}" y="${LINE_Y - 22}">${esc(p.date)}</text>
    ${lines.map((l, i) => `<text class="tt" x="${p.x - 5}" y="${LINE_Y + 34 + i * 22}">${esc(l)}</text>`).join('')}
    <text class="lane" x="${p.x - 5}" y="${LINE_Y + 34 + 3 * 22 + 14}">${p.next ? 'Next goal' : kind(p.kind).label}</text>`;
  }).join('');
  svg.style.color = 'var(--ink)';
  svg.innerHTML = line + st;
}
const metroRO = new ResizeObserver(drawMetro);
metroRO.observe(svg);

/* ---------- goals board ---------- */
const COLS = [
  { id: 'now', label: 'Now', c: 'var(--red)' },
  { id: 'next', label: 'Next', c: 'var(--amber)' },
  { id: 'later', label: 'Later', c: 'var(--blue)' },
  { id: 'done', label: 'Done', c: 'var(--green)' }
];
const pad = n => String(n).padStart(2, '0');
const now = new Date();
const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
function fmtDate(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); if (!m) return '';
  return new Date(+m[1], m[2] - 1, +m[3]).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}
function pct(g) {
  if (g.horizon === 'done') return 100;
  const s = g.steps || []; if (!s.length) return null;
  return Math.round(100 * s.filter(x => x.done).length / s.length);
}
function card(g) {
  const p = pct(g), late = g.due && g.due < today && g.horizon !== 'done';
  return `<article class="goal" data-id="${esc(g.id)}">
    <h4>${esc(g.title)}</h4>
    ${g.why ? `<p class="why">${esc(g.why)}</p>` : ''}
    ${g.due ? `<span class="due${late ? ' late' : ''}">${late ? 'Overdue · ' : 'Target '}${esc(fmtDate(g.due))}</span>` : ''}
    ${p !== null ? `<div class="bar" role="img" aria-label="${p}% complete"><i style="width:${p}%"></i></div>` : ''}
    ${(g.steps || []).length ? `<ul class="steps">${g.steps.map((s, i) => `<li><label><input type="checkbox" data-step="${i}"${s.done ? ' checked' : ''}><span class="${s.done ? 'x' : ''}">${esc(s.text)}</span></label></li>`).join('')}</ul>` : ''}
    <div class="gact">
      <button type="button" data-act="edit">Edit</button>
      ${g.horizon === 'done' ? '<button type="button" data-act="reopen">Reopen</button>' : '<button type="button" data-act="done">Mark done</button>'}
    </div>
  </article>`;
}
function renderGoals() {
  $('board').innerHTML = COLS.map(c => {
    const list = goals.filter(g => (g.horizon || 'now') === c.id);
    return `<div class="col" style="--c:${c.c}"><h3>${c.label}<span>${list.length}</span></h3>
      ${list.length ? list.map(card).join('') : '<p class="empty">Nothing here yet.</p>'}</div>`;
  }).join('');
  const active = goals.filter(g => g.horizon !== 'done').length;
  const steps = goals.flatMap(g => g.steps || []);
  $('gsum').textContent = `${active} active goal${active === 1 ? '' : 's'} · ${steps.filter(s => s.done).length} of ${steps.length} steps done`;
  $('undo').hidden = !hist.length;
}
renderGoals();

const toast = msg => {
  const t = $('toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2200);
};

$('board').addEventListener('change', e => {
  const cb = e.target.closest('input[data-step]'); if (!cb) return;
  const id = cb.closest('.goal').dataset.id;
  commit(goals.map(g => g.id !== id ? g : { ...g, steps: g.steps.map((s, i) => i === +cb.dataset.step ? { ...s, done: cb.checked } : s) }));
});
$('board').addEventListener('click', e => {
  const b = e.target.closest('button[data-act]'); if (!b) return;
  const id = b.closest('.goal').dataset.id;
  const act = b.dataset.act;
  if (act === 'edit') return openDlg(goals.find(g => g.id === id));
  const horizon = act === 'done' ? 'done' : 'now';
  commit(goals.map(g => g.id === id ? { ...g, horizon } : g));
  toast(act === 'done' ? 'Goal marked done' : 'Goal moved to Now');
});

/* ---------- dialog ---------- */
const dlg = $('dlg');
let editing = null;
function openDlg(g) {
  editing = g || null;
  $('dlgTitle').textContent = g ? 'Edit goal' : 'Add goal';
  $('gTitle').value = g?.title || '';
  $('gWhy').value = g?.why || '';
  $('gHorizon').value = g?.horizon || 'now';
  $('gDue').value = g?.due || '';
  $('gSteps').value = (g?.steps || []).map(s => (s.done ? 'x ' : '') + s.text).join('\n');
  $('gDelete').hidden = !g;
  dlg.showModal();
  $('gTitle').focus();
}
$('addGoal').addEventListener('click', () => openDlg(null));
$('gCancel').addEventListener('click', () => dlg.close());
$('gform').addEventListener('submit', e => {
  e.preventDefault();
  const title = $('gTitle').value.trim(); if (!title) return;
  const steps = $('gSteps').value.split('\n').map(l => l.trim()).filter(Boolean)
    .map(l => /^x\s+/i.test(l) ? { text: l.replace(/^x\s+/i, ''), done: true } : { text: l, done: false });
  const g = { id: editing?.id || 'g' + Date.now().toString(36), title, horizon: $('gHorizon').value, due: $('gDue').value, why: $('gWhy').value.trim(), steps };
  commit(editing ? goals.map(x => x.id === g.id ? g : x) : [...goals, g]);
  dlg.close();
  toast(editing ? 'Goal updated' : 'Goal added');
});
$('gDelete').addEventListener('click', () => {
  if (!editing) return;
  commit(goals.filter(g => g.id !== editing.id));
  dlg.close();
  toast('Goal deleted · Undo is available');
});

/* ---------- metro slider ---------- */
const mscroll = $('mscroll'), mSlide = $('mSlide');
function syncSlider() {
  const max = Math.max(0, mscroll.scrollWidth - mscroll.clientWidth);
  mSlide.max = max;
  mSlide.value = mscroll.scrollLeft;
  mSlide.hidden = false;
}
mSlide.addEventListener('input', () => { mscroll.scrollLeft = +mSlide.value; });
mscroll.addEventListener('scroll', () => { mSlide.value = mscroll.scrollLeft; }, { passive: true });
window.addEventListener('resize', syncSlider);

/* ---------- tabs (hash routing: #home #work #story #goals) ---------- */
const VIEWS = ['home', 'work', 'story', 'goals'];
function showView() {
  const h = (location.hash || '#home').slice(1);
  const v = VIEWS.includes(h) ? h : 'home';
  document.querySelectorAll('.view').forEach(s => s.classList.toggle('on', s.id === v));
  document.querySelectorAll('.top nav a').forEach(a => {
    if (a.getAttribute('href') === '#' + v) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
  drawMetro();
  syncSlider();
}
window.addEventListener('hashchange', showView);
showView();

/* ---------- toolbar ---------- */
$('undo').addEventListener('click', () => {
  if (!hist.length) return;
  goals = hist.pop(); persist(); renderGoals(); drawMetro(); toast('Undone');
});
$('reset').addEventListener('click', () => {
  commit(clone(D.goals || []));
  toast('Reset to data.js · Undo is available');
});
$('copy').addEventListener('click', async () => {
  const text = 'goals: ' + JSON.stringify(goals, null, 2);
  try { await navigator.clipboard.writeText(text); toast('Copied. Paste over goals in data.js'); }
  catch (e) {
    const ta = document.createElement('textarea'); ta.value = text; document.body.append(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
    ta.remove(); toast(ok ? 'Copied. Paste over goals in data.js' : 'Copy was blocked by the browser');
  }
});
}
