/* ==========================================================================
   Cœur du portfolio : état, i18n, fenêtres, sections, HUD, raccourcis
   ========================================================================== */
'use strict';

/* ---------- Stockage local (préférences uniquement) ---------- */
const Store = {
  get(k, d) { try { const v = localStorage.getItem('lw.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('lw.' + k, JSON.stringify(v)); } catch { /* ignoré */ } },
  clear() { try { Object.keys(localStorage).filter(k => k.startsWith('lw.')).forEach(k => localStorage.removeItem(k)); } catch { /* ignoré */ } }
};

const S = {
  lang: Store.get('lang', 'fr'), // français par défaut (jury)
  theme: Store.get('theme', 'dark'),
  chrome: Store.get('chrome', 'mac'), // style macOS par défaut
  calm: Store.get('calm', matchMedia('(prefers-reduced-motion: reduce)').matches),
  view: Store.get('view', 'desktop'),
  ach: new Set(Store.get('ach', [])),
  visited: new Set(),
  filter: 'all'
};

/* ---------- Utilitaires ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const t = k => (I18N[S.lang] && I18N[S.lang][k]) ?? I18N.fr[k] ?? k;
const tx = o => (o == null ? '' : typeof o === 'string' ? o : (o[S.lang] ?? o.en ?? o.fr ?? ''));
const isTodo = s => /TODO/.test(s);
const txt = o => { const s = tx(o); return isTodo(s) ? `<span class="todo">${esc(s.replace(/TODO\s*:?\s*/g, '') || t('g.todo'))}</span>` : esc(s); };
const ext = (url, label) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
const fmtTime = (tz, opts = {}) => new Intl.DateTimeFormat(S.lang, { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, ...(tz ? { timeZone: tz } : {}), ...opts }).format(new Date());
const fmtDate = tz => new Intl.DateTimeFormat(S.lang, { weekday: 'long', day: 'numeric', month: 'long', ...(tz ? { timeZone: tz } : {}) }).format(new Date());

/* ---------- Icônes ---------- */
const P = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
  profile: P('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'),
  skills: P('<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>'),
  projects: P('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
  timeline: P('<path d="M12 3v18"/><circle cx="12" cy="7" r="2"/><circle cx="12" cy="17" r="2"/><path d="M14 7h6M4 17h6"/>'),
  certifs: P('<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>'),
  veille: P('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l7-7"/>'),
  synthese: P('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>'),
  cv: P('<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h6"/>'),
  contact: P('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  terminal: P('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m6 9 3 3-3 3M12 15h6"/>'),
  assistant: P('<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8" stroke-dasharray="3 3"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3"/>'),
  achievements: P('<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8M9 17h6"/>'),
  settings: P('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),
  legal: P('<path d="M12 3v18M5 21h14M6 7h12M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z"/>'),
  privacy: P('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  security: P('<path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/>'),
  help: P('<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17h.01"/>'),
  sun: P('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon: P('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'),
  window: P('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><circle cx="6" cy="6.5" r=".6"/><circle cx="8.5" cy="6.5" r=".6"/>'),
  list: P('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),
  grid: P('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
  shield: P('<path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z"/>'),
  net: P('<circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v5M12 12l-6 5M12 12l6 5"/>'),
  code: P('<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>'),
  download: P('<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>'),
  ext: P('<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>')
};
const TYPE_COLOR = { cours: 'c-lav', pro: 'c-mint', perso: 'c-peach' };
const KIND = { edu: ['c-lav', 'tl.edu'], pro: ['c-mint', 'tl.pro'], ap: ['c-peach', 'tl.ap'], job: ['c-sky', 'tl.job'] };
const TYPE_LABEL = { cours: 'f.cours', pro: 'f.pro', perso: 'f.perso' };

/* ==========================================================================
   Rendu des sections
   ========================================================================== */
const R = {};

R.profile = () => `
  <div class="profile-top">
    <div class="avatar">${esc(PROFILE.initials)}</div>
    <div><h2 class="w-h">${esc(PROFILE.name)}</h2><p class="w-sub" style="margin:0">${txt(PROFILE.role)}</p></div>
  </div>
  <p class="lead">${txt(PROFILE.bio)}</p>
  <h3 class="w-h2">${t('profile.facts')}</h3>
  <div class="facts">
    <div class="fact"><b>${t('profile.location')}</b>${txt(PROFILE.location)}</div>
    <div class="fact"><b>${t('profile.formation')}</b>${t('profile.formationText')}</div>
    <div class="fact"><b>${t('profile.goal')}</b>${t('profile.goalText')}</div>
    <div class="fact"><b>GitHub</b>${ext(PROFILE.github, '@' + PROFILE.handle)}</div>
  </div>
  <h3 class="w-h2">${t('profile.road')}</h3>
  <div class="road">${ROADMAP.map(r => `<div class="road-step ${r.state}"><span class="tl-when">${txt(r.when)}</span><b>${txt(r.title)}</b><p>${txt(r.text)}</p></div>`).join('')}</div>
  <div class="chips" style="margin-top:20px">
    <button class="btn small" data-open="projects">${ICONS.projects} ${t('nav.projects')}</button>
    <button class="btn small" data-open="cv">${ICONS.cv} ${t('nav.cv')}</button>
    <button class="btn small" data-open="contact">${ICONS.contact} ${t('nav.contact')}</button>
  </div>`;

R.skills = () => `
  <h2 class="w-h">${t('nav.skills')}</h2><p class="w-sub">${t('skills.intro')}</p>
  <div class="grid g3">${SKILL_SPACES.map(sp => `
    <div class="card space hover c-${sp.color === 'lavender' ? 'lav' : sp.color}">
      <div class="space-head"><span class="space-icon">${ICONS[{ cyber: 'shield', network: 'net', dev: 'code', ai: 'assistant' }[sp.id]]}</span><h3>${txt(sp.title)}</h3></div>
      <p>${txt(sp.desc)}</p>
      ${sp.skills.map(([n, v]) => `<div class="bar"><div class="bar-top"><span>${esc(n)}</span><span>${v}%</span></div><div class="bar-track"><div class="bar-fill" style="--v:${v}%"></div></div></div>`).join('')}
    </div>`).join('')}
  </div>
  <h3 class="w-h2">${t('p.skills')}</h3>
  <div>${BTS_SKILLS.map(s => `<span class="skill-badge"><b>${s.id}</b>${txt(s.label)}</span>`).join('')}</div>`;

const projCard = p => `
  <button class="card hover proj ${TYPE_COLOR[p.type]}" data-project="${esc(p.id)}" data-type="${p.type}">
    <div class="proj-top"><span class="tag">${t(TYPE_LABEL[p.type])}</span>${p.featured ? `<span class="star">★ ${t('p.featured')}</span>` : `<span class="period">${esc(p.period)}</span>`}</div>
    <h3>${txt(p.title)}</h3>
    <p>${txt(p.summary)}</p>
    <div class="chips">${p.tech.slice(0, 4).map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div>
    <span class="more">${t('p.open')} →</span>
  </button>`;

R.projects = () => `
  <h2 class="w-h">${t('nav.projects')}</h2><p class="w-sub">${PROJECTS.length} · ${t('f.cours')} · ${t('f.pro')} · ${t('f.perso')}</p>
  <div class="filters" role="group">${['all', 'cours', 'pro', 'perso'].map(f => `<button class="filter" data-filter="${f}" aria-pressed="${S.filter === f}">${t('f.' + f)}</button>`).join('')}</div>
  <div class="grid g2 proj-grid">${PROJECTS.filter(p => S.filter === 'all' || p.type === S.filter).map(projCard).join('')}</div>`;

R.project = id => {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) return '';
  return `
  <div class="detail-meta"><span class="tag ${TYPE_COLOR[p.type]}">${t(TYPE_LABEL[p.type])}</span><span class="chip">${t('p.period')} · ${esc(p.period)}</span></div>
  <h2 class="w-h">${txt(p.title)}</h2><p class="w-sub">${txt(p.summary)}</p>
  <h3 class="w-h2">${t('p.context')}</h3><p>${txt(p.context)}</p>
  <h3 class="w-h2">${t('p.tasks')}</h3><ul class="list">${p.tasks.map(x => `<li>${txt(x)}</li>`).join('')}</ul>
  <h3 class="w-h2">${t('p.tech')}</h3><div class="chips" style="margin:0">${p.tech.map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div>
  <h3 class="w-h2">${t('p.skills')}</h3>
  <div>${p.skills.map(id => { const s = BTS_SKILLS.find(b => b.id === id); return `<span class="skill-badge"><b>${id}</b>${txt(s.label)}</span>`; }).join('')}</div>
  <h3 class="w-h2">${t('p.docs')}</h3>
  ${p.docs.length ? `<div class="chips" style="margin:0">${p.docs.map(d => `<a class="btn small" href="${esc(d.url)}" target="_blank" rel="noopener noreferrer">${ICONS.download} ${esc(tx(d.label))}</a>`).join('')}</div>` : `<p class="todo">${t('p.nodocs')}</p>`}`;
};

R.timeline = () => `
  <h2 class="w-h">${t('nav.timeline')}</h2><p class="w-sub">${t('tl.edu')} · ${t('tl.pro')} · ${t('tl.ap')}</p>
  <div class="timeline">${TIMELINE.map(e => `
    <div class="tl-item card ${KIND[e.kind][0]}">
      <span class="tl-when">${txt(e.when)} · ${t(KIND[e.kind][1])}</span>
      <h3>${txt(e.title)}</h3><p><b>${txt(e.where)}</b> — ${txt(e.text)}</p>
    </div>`).join('')}
  </div>`;

R.certifs = () => `
  <h2 class="w-h">${t('nav.certifs')}</h2><p class="w-sub">${CERTIFS.filter(c => c.status === 'done').length} ${t('cert.count')}</p>
  <div class="grid g2">${CERTIFS.map(c => `
    <div class="card hover cert ${c.status === 'done' ? 'c-mint' : c.status === 'progress' ? 'c-lemon' : 'c-lav'}">
      <div class="cert-top">
        ${c.img ? `<img class="cert-badge" src="${esc(c.img)}" alt="Badge ${esc(c.name)}" width="88" height="88">` : `<span class="cert-seal">${esc(c.issuer.slice(0, 4))}</span>`}
        <div><span class="tag">${t('cert.' + c.status)}</span>${c.score ? ` <span class="chip">${esc(c.score)}</span>` : ''}
        <h3 style="margin-top:8px">${txt(c.name)}</h3><p>${esc(c.issuer)}${c.date ? ' · ' + esc(c.date) : ''}</p></div>
      </div>
      ${c.desc ? `<p style="margin-top:12px">${txt(c.desc)}</p>` : ''}
      ${c.pdf ? `<a class="btn small" style="margin-top:14px" href="${esc(c.pdf)}" target="_blank" rel="noopener">${ICONS.download} ${t('cert.view')}</a>` : ''}
    </div>`).join('')}
  </div>`;

R.veille = () => `
  <h2 class="w-h">${t('nav.veille')}</h2><p class="w-sub">${t('veille.intro')}</p>
  <h3 class="w-h2">${t('veille.axes')}</h3>
  <div class="grid g3">${VEILLE.axes.map((a, i) => `<div class="card hover ${['c-lav', 'c-pink', 'c-mint'][i % 3]}"><h3>${txt(a.title)}</h3><p>${txt(a.text)}</p></div>`).join('')}</div>
  <h3 class="w-h2">${t('veille.articles')}</h3>
  ${VEILLE.articles.length ? `<div class="grid">${VEILLE.articles.map(a => `<div class="card"><span class="tl-when">${esc(a.date)} · ${esc(a.source)}</span><h3>${a.url ? ext(a.url, a.title) : esc(a.title)}</h3><p>${esc(a.note || '')}</p></div>`).join('')}</div>` : `<p class="todo">${t('veille.empty')}</p>`}
  <h3 class="w-h2">${t('veille.sources')}</h3>
  <div class="chips" style="margin:0">${VEILLE.sources.map(s => `<a class="chip" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.name)} ↗</a>`).join('')}</div>
  <h3 class="w-h2">${t('veille.tools')}</h3>
  <div class="chips" style="margin:0">${VEILLE.tools.map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div>`;

R.synthese = () => {
  const groups = [['cours', t('f.cours')], ['pro', t('f.pro')], ['perso', t('f.perso')]];
  return `
  <h2 class="w-h">${t('nav.synthese')}</h2><p class="w-sub">${t('syn.intro')}</p>
  <div class="table-wrap"><table class="syn">
    <thead><tr><th>${t('syn.real')}</th>${BTS_SKILLS.map(s => `<th title="${esc(tx(s.label))}">${s.id}</th>`).join('')}</tr></thead>
    <tbody>${groups.map(([g, label]) => {
      const rows = PROJECTS.filter(p => p.type === g);
      if (!rows.length) return '';
      return `<tr class="grp"><td colspan="${BTS_SKILLS.length + 1}">${label}</td></tr>` + rows.map(p => `<tr data-project="${esc(p.id)}"><td>${txt(p.title)}<br><span class="tl-when">${esc(p.period)}</span></td>${BTS_SKILLS.map(s => `<td>${p.skills.includes(s.id) ? '<span class="ok" aria-label="oui">✓</span>' : ''}</td>`).join('')}</tr>`).join('');
    }).join('')}</tbody>
  </table></div>
  <div class="legend">${BTS_SKILLS.map(s => `<details><summary><b>${s.id}</b>${txt(s.label)}</summary><ul class="list">${(s.details || []).map(d => `<li>${txt(d)}</li>`).join('')}</ul></details>`).join('')}</div>
  <p style="margin-top:18px"><a class="btn small" href="${esc(PROFILE.synthesePdf)}" target="_blank" rel="noopener">${ICONS.download} ${t('g.download')}</a></p>`;
};

R.cv = () => `
  <div class="cv-head">
    <div><h2 class="w-h">${esc(PROFILE.name)}</h2><p class="w-sub" style="margin:0">${txt(PROFILE.role)}<br>${txt(PROFILE.location)}${PROFILE.email ? ' · ' + esc(PROFILE.email) : ''}</p></div>
    <div class="cv-actions">
      <a class="btn small primary" href="${esc(PROFILE.cvPdf)}" target="_blank" rel="noopener">${ICONS.download} ${t('g.download')}</a>
      <button class="btn small" data-print>🖨</button>
    </div>
  </div>
  <p class="w-sub" style="margin-top:12px">${t('cv.intro')}</p>
  <div class="cv-cols">
    <div>
      <h3 class="w-h2">${t('cv.exp')}</h3>
      <div class="timeline">${TIMELINE.map(e => `<div class="tl-item ${KIND[e.kind][0]}"><span class="tl-when">${txt(e.when)}</span><div><b>${txt(e.title)}</b></div><div class="w-sub" style="margin:0">${txt(e.where)}</div></div>`).join('')}</div>
      <h3 class="w-h2">${t('nav.projects')}</h3>
      <ul class="list">${PROJECTS.filter(p => p.featured || p.type === 'pro').map(p => `<li><a href="#" data-project="${esc(p.id)}">${txt(p.title)}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h3 class="w-h2">${t('cv.skills')}</h3>
      ${SKILL_SPACES.map(sp => `<p style="margin:0 0 10px"><b>${txt(sp.title)}</b><br><span class="w-sub">${sp.skills.slice(0, 4).map(s => esc(s[0])).join(' · ')}</span></p>`).join('')}
      <h3 class="w-h2">${t('nav.certifs')}</h3>
      <ul class="list">${CERTIFS.map(c => `<li>${txt(c.name)} <span class="w-sub">— ${esc(c.issuer)}${c.date ? ', ' + esc(c.date.slice(-4)) : ''}</span></li>`).join('')}</ul>
      <h3 class="w-h2">${t('cv.langs')}</h3>
      ${SPOKEN.map(l => `<p style="margin:0 0 6px"><b>${txt(l.name)}</b> — <span class="w-sub">${txt(l.level)}</span></p>`).join('')}
      <p style="margin:10px 0 0"><span class="chip">${txt(DRIVING)}</span></p>
      <h3 class="w-h2">${t('cv.interests')}</h3>
      <ul class="list">${INTERESTS.map(i => `<li>${txt(i)}</li>`).join('')}</ul>
    </div>
  </div>`;

R.contact = () => {
  const items = [];
  [PROFILE.email, PROFILE.email2].filter(Boolean).forEach((m, i) => items.push(`<div class="card hover ${i ? 'c-pink' : 'c-mint'}"><h3>${t('contact.email')}</h3><p><a href="mailto:${esc(m)}">${esc(m)}</a></p><button class="btn small" style="margin-top:10px" data-copy="${esc(m)}">${t('g.copy')}</button></div>`));
  if (PROFILE.linkedin) items.push(`<div class="card hover c-sky"><h3>LinkedIn</h3><p>${ext(PROFILE.linkedin, PROFILE.linkedin.replace(/^https?:\/\/(www\.)?/, ''))}</p></div>`);
  if (PROFILE.github) items.push(`<div class="card hover c-lav"><h3>GitHub</h3><p>${ext(PROFILE.github, '@' + PROFILE.handle)}</p></div>`);
  return `<h2 class="w-h">${t('nav.contact')}</h2><p class="w-sub">${t('contact.intro')}</p>
    <div class="grid g3">${items.join('')}</div>
    ${!PROFILE.email ? `<p class="todo" style="margin-top:16px">${t('contact.todo')}</p>` : ''}`;
};

R.achievements = () => {
  const n = ACHIEVEMENTS.filter(a => S.ach.has(a.id)).length;
  return `<h2 class="w-h">${t('ach.title')}</h2><p class="w-sub">${n} / ${ACHIEVEMENTS.length} ${t('ach.progress')}</p>
    <div class="progress"><span style="width:${(n / ACHIEVEMENTS.length) * 100}%"></span></div>
    <div class="grid g2">${ACHIEVEMENTS.map(a => `<div class="card ach ${S.ach.has(a.id) ? 'on' : ''}"><span class="ach-ico">${esc(a.icon)}</span><div><h3 style="font-size:15px;margin:0">${txt(a.title)}</h3><p>${txt(a.desc)}</p></div></div>`).join('')}</div>`;
};

R.settings = () => {
  const seg = (name, opts, cur) => `<div class="seg" data-set="${name}">${opts.map(([v, l]) => `<button data-v="${v}" aria-pressed="${cur === v}">${l}</button>`).join('')}</div>`;
  return `<h2 class="w-h">${t('nav.settings')}</h2>
    <div class="set-row"><span>${t('set.lang')}</span>${seg('lang', LANGS.map(l => [l.code, l.label]), S.lang)}</div>
    <div class="set-row"><span>${t('set.theme')}</span>${seg('theme', [['dark', t('set.dark')], ['light', t('set.light')]], S.theme)}</div>
    <div class="set-row"><span>${t('set.chrome')}</span>${seg('chrome', [['mac', 'macOS'], ['win', 'Windows'], ['linux', 'Linux']], S.chrome)}</div>
    <div class="set-row"><span>${t('set.motion')}</span>${seg('calm', [['false', t('set.on')], ['true', t('set.off')]], String(S.calm))}</div>
    <div class="set-row"><span>${t('hud.desktop')} / ${t('hud.simple')}</span>${seg('view', [['desktop', t('hud.desktop')], ['classic', t('hud.simple')]], S.view)}</div>
    <div class="set-row"><span>${t('nav.legal')}</span><div class="chips" style="margin:0"><button class="btn small" data-open="legal">${t('nav.legal')}</button><button class="btn small" data-open="privacy">${t('nav.privacy')}</button><button class="btn small" data-open="security">${t('nav.security')}</button></div></div>`;
};

R.help = () => `<h2 class="w-h">${t('keys.title')}</h2>
  <div class="keys" style="margin-top:16px">
    <span><kbd>1</kbd>…<kbd>9</kbd></span><span>${t('keys.sections')} (${SECTION_ORDER.map(id => t(SECTIONS[id].key)).join(', ')})</span>
    <kbd>T</kbd><span>${t('keys.term')}</span>
    <kbd>N</kbd><span>${t('keys.nova')}</span>
    <kbd>D</kbd><span>${t('keys.theme')}</span>
    <kbd>L</kbd><span>${t('keys.lang')}</span>
    <kbd>Esc</kbd><span>${t('keys.close')}</span>
    <kbd>?</kbd><span>${t('keys.help')}</span>
  </div>`;

R.legal = () => `<h2 class="w-h">${t('nav.legal')}</h2><div class="prose">${t('legal.body')}</div><a class="btn small full-link" href="mentions-legales.html" target="_blank" rel="noopener">${ICONS.ext} ${t('legal.full')}</a>`;
R.privacy = () => `<h2 class="w-h">${t('nav.privacy')}</h2><div class="prose">${t('privacy.body')}</div><div class="chips"><button class="btn small" data-clear>${t('privacy.clear')}</button><a class="btn small" href="confidentialite.html" target="_blank" rel="noopener">${ICONS.ext} ${t('legal.full')}</a></div>`;
R.security = () => `<h2 class="w-h">${t('nav.security')}</h2><div class="prose">${t('security.body')}</div><a class="btn small full-link" href="securite.html" target="_blank" rel="noopener">${ICONS.ext} ${t('legal.full')}</a>`;

/* Registre : clé i18n, icône, taille, couleur dock */
const SECTIONS = {
  profile: { key: 'nav.profile', w: 760, h: 600, c: 'var(--lav)' },
  skills: { key: 'nav.skills', w: 860, h: 640, c: 'var(--mint)' },
  projects: { key: 'nav.projects', w: 880, h: 660, c: 'var(--peach)' },
  timeline: { key: 'nav.timeline', w: 640, h: 560, c: 'var(--sky)' },
  certifs: { key: 'nav.certifs', w: 720, h: 460, c: 'var(--lemon)' },
  veille: { key: 'nav.veille', w: 820, h: 620, c: 'var(--pink)' },
  synthese: { key: 'nav.synthese', w: 900, h: 640, c: 'var(--mint)' },
  cv: { key: 'nav.cv', w: 860, h: 680, c: 'var(--lav)' },
  contact: { key: 'nav.contact', w: 680, h: 420, c: 'var(--peach)' },
  terminal: { key: 'nav.terminal', w: 720, h: 460, c: 'var(--mint)' },
  assistant: { key: 'nav.assistant', w: 460, h: 600, c: 'var(--lav)' },
  achievements: { key: 'nav.achievements', w: 680, h: 560, c: 'var(--lemon)' },
  settings: { key: 'nav.settings', w: 640, h: 520, c: 'var(--sky)' },
  help: { key: 'keys.title', w: 560, h: 440, c: 'var(--lav)' },
  legal: { key: 'nav.legal', w: 620, h: 520, c: 'var(--faint)' },
  privacy: { key: 'nav.privacy', w: 620, h: 480, c: 'var(--faint)' },
  security: { key: 'nav.security', w: 620, h: 480, c: 'var(--faint)' }
};
const SECTION_ORDER = ['profile', 'skills', 'projects', 'timeline', 'certifs', 'veille', 'synthese', 'cv', 'contact'];
const DOCK = [...SECTION_ORDER, '|', 'terminal', 'assistant', 'achievements', 'settings'];

/* ==========================================================================
   Gestionnaire de fenêtres
   ========================================================================== */
const WM = {
  z: 10, n: 0,
  layer: null,
  get(id) { return $(`.win[data-id="${CSS.escape(id)}"]`, this.layer); },
  render(id) {
    if (id.startsWith('project:')) return R.project(id.slice(8));
    return R[id] ? R[id]() : '';
  },
  title(id) {
    if (id.startsWith('project:')) { const p = PROJECTS.find(x => x.id === id.slice(8)); return { icon: ICONS.projects, label: p ? tx(p.title) : '' }; }
    return { icon: ICONS[id] || ICONS.window, label: t(SECTIONS[id].key) };
  },
  open(id) {
    let w = this.get(id);
    if (w) { w.classList.remove('min'); this.focus(w); return w; }
    const conf = id.startsWith('project:') ? { w: 720, h: 600 } : SECTIONS[id];
    const area = this.layer.getBoundingClientRect();
    const ww = Math.min(conf.w, area.width - 24), hh = Math.min(conf.h, area.height - 16);
    const off = (this.n++ % 6) * 28;
    const x = Math.max(8, Math.round((area.width - ww) / 2 - 80 + off));
    const y = Math.max(8, Math.round((area.height - hh) / 2 - 40 + off * .7));
    const { icon, label } = this.title(id);
    w = document.createElement('div');
    w.className = 'win';
    w.dataset.id = id;
    w.dataset.opened = Date.now();
    w.setAttribute('role', 'dialog');
    w.setAttribute('aria-label', label);
    w.style.cssText = `left:${x}px;top:${y}px;width:${ww}px;height:${hh}px`;
    w.innerHTML = `
      <div class="win-bar">
        <div class="win-ctrls">
          <button data-act="min" aria-label="${t('g.min')}" title="${t('g.min')}">${S.chrome === 'win' ? '─' : S.chrome === 'linux' ? '–' : '−'}</button>
          <button data-act="max" aria-label="${t('g.max')}" title="${t('g.max')}">${S.chrome === 'win' ? '▢' : S.chrome === 'linux' ? '□' : '+'}</button>
          <button data-act="close" aria-label="${t('g.close')}" title="${t('g.close')}">${S.chrome === 'mac' ? '×' : '✕'}</button>
        </div>
        <div class="win-title">${icon}<span>${esc(label)}</span></div>
      </div>
      <div class="win-body">${this.render(id)}</div>`;
    this.layer.appendChild(w);
    this.drag(w);
    this.focus(w);
    Hooks.after(id, w);
    visit(id);
    updateDock();
    if (!id.startsWith('project:') && !['help'].includes(id)) history.replaceState(null, '', '#' + id);
    return w;
  },
  focus(w) {
    $$('.win.active', this.layer).forEach(x => x.classList.remove('active'));
    w.classList.add('active');
    w.style.zIndex = ++this.z;
  },
  close(w) {
    if (!w) return;
    w.classList.add('closing');
    setTimeout(() => { w.remove(); updateDock(); const top = this.top(); if (top) this.focus(top); }, 200);
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  },
  top() { return $$('.win:not(.min):not(.closing)', this.layer).sort((a, b) => b.style.zIndex - a.style.zIndex)[0]; },
  refreshAll() {
    $$('.win', this.layer).forEach(w => {
      const id = w.dataset.id;
      const { icon, label } = this.title(id);
      $('.win-title', w).innerHTML = `${icon}<span>${esc(label)}</span>`;
      w.setAttribute('aria-label', label);
      const map = { min: 'g.min', max: 'g.max', close: 'g.close' };
      $$('.win-ctrls button', w).forEach(b => { b.title = t(map[b.dataset.act]); b.setAttribute('aria-label', b.title); });
      $('.win-ctrls [data-act="min"]', w).textContent = S.chrome === 'win' ? '─' : S.chrome === 'linux' ? '–' : '−';
      $('.win-ctrls [data-act="max"]', w).textContent = S.chrome === 'win' ? '▢' : S.chrome === 'linux' ? '□' : '+';
      $('.win-ctrls [data-act="close"]', w).textContent = S.chrome === 'mac' ? '×' : '✕';
      const body = $('.win-body', w), st = body.scrollTop;
      body.innerHTML = this.render(id);
      body.scrollTop = st;
      Hooks.after(id, w);
    });
  },
  drag(w) {
    const bar = $('.win-bar', w);
    let sx, sy, ox, oy, dragging = false;
    bar.addEventListener('pointerdown', e => {
      this.focus(w);
      if (e.target.closest('button') || innerWidth <= 860 || w.classList.contains('max')) return;
      dragging = true; sx = e.clientX; sy = e.clientY; ox = w.offsetLeft; oy = w.offsetTop;
      bar.setPointerCapture(e.pointerId);
    });
    bar.addEventListener('pointermove', e => {
      if (!dragging) return;
      const L = this.layer.getBoundingClientRect();
      w.style.left = Math.min(Math.max(ox + e.clientX - sx, -w.offsetWidth + 120), L.width - 120) + 'px';
      w.style.top = Math.min(Math.max(oy + e.clientY - sy, 0), L.height - 40) + 'px';
    });
    bar.addEventListener('pointerup', () => { dragging = false; });
    bar.addEventListener('dblclick', e => { if (!e.target.closest('button')) w.classList.toggle('max'); });
    w.addEventListener('pointerdown', () => this.focus(w));
  }
};

/* Actions spécifiques après rendu d'une fenêtre */
const Hooks = {
  after(id, el) {
    if (id === 'terminal' && window.Terminal) Terminal.mount(el);
    if (id === 'assistant' && window.Nova) Nova.mount(el);
  }
};

/* ==========================================================================
   Succès, toasts
   ========================================================================== */
function unlock(id) {
  if (S.ach.has(id)) return;
  const a = ACHIEVEMENTS.find(x => x.id === id);
  if (!a) return;
  S.ach.add(id);
  Store.set('ach', [...S.ach]);
  toast(`<span class="ach-ico">${esc(a.icon)}</span><div><small>${t('ach.unlocked')}</small><b>${esc(tx(a.title))}</b></div>`);
  const w = WM.get('achievements');
  if (w) $('.win-body', w).innerHTML = R.achievements();
}
function toast(html, ms = 3600) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = html;
  $('#toasts').appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 400); }, ms);
}
function visit(id) {
  if (!SECTION_ORDER.includes(id)) return;
  S.visited.add(id);
  if (S.visited.size >= 6) unlock('explorer');
}

/* ==========================================================================
   Préférences
   ========================================================================== */
function applyTheme() {
  document.documentElement.dataset.theme = S.theme;
  $('#themeBtn').innerHTML = S.theme === 'dark' ? ICONS.sun : ICONS.moon;
  $('meta[name="theme-color"]').content = S.theme === 'dark' ? '#0a0c16' : '#f4f2fb';
}
function applyChrome() { document.documentElement.dataset.chrome = S.chrome; $('#chromeBtn').innerHTML = ICONS.window; $('#chromeBtn').title = S.chrome; }
function applyCalm() { document.body.classList.toggle('calm', !!S.calm); }
function applyView() {
  const classic = S.view === 'classic';
  document.body.classList.toggle('classic', classic);
  $('#classic').hidden = !classic;
  $('#viewBtn').innerHTML = classic ? ICONS.grid : ICONS.list;
  $('#viewBtn').title = classic ? t('hud.desktop') : t('hud.simple');
  if (classic) renderClassic();
}
function applyLang() {
  document.documentElement.lang = S.lang;
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $('#hudRole').textContent = tx(PROFILE.role);
  const st = $('#statusPill'); st.dataset.s = PROFILE.status; $('.status-text', st).textContent = tx(PROFILE.statusText);
  $('#langSelect').value = S.lang;
  const bs = $('#bootSkip'); if (bs) bs.textContent = t('boot.skip');
  $('#skipLink').textContent = t('nav.profile');
  buildDock();
  WM.refreshAll();
  if (S.view === 'classic') renderClassic();
  applyView();
}
function setPref(k, v) {
  if (k === 'calm') v = v === true || v === 'true';
  if (S[k] === v) return;
  S[k] = v; Store.set(k, v);
  if (k === 'lang') { applyLang(); unlock('polyglot'); }
  if (k === 'theme') { applyTheme(); unlock('theme'); }
  if (k === 'chrome') { applyChrome(); WM.refreshAll(); unlock('chrome'); }
  if (k === 'calm') applyCalm();
  if (k === 'view') applyView();
  const w = WM.get('settings');
  if (w) $('.win-body', w).innerHTML = R.settings();
}
const cycle = (arr, cur) => arr[(arr.indexOf(cur) + 1) % arr.length];

/* ==========================================================================
   Dock & vue classique
   ========================================================================== */
function buildDock() {
  const dock = $('#dock');
  let n = 0;
  dock.innerHTML = DOCK.map(id => {
    if (id === '|') return '<span class="sep"></span>';
    const k = SECTION_ORDER.includes(id) ? ++n : id === 'terminal' ? 'T' : id === 'assistant' ? 'N' : '';
    return `<button class="dock-item" data-open="${id}" style="--c:${SECTIONS[id].c}" aria-label="${esc(t(SECTIONS[id].key))}">${ICONS[id]}<span class="tip">${esc(t(SECTIONS[id].key))}</span>${k ? `<span class="key">${k}</span>` : ''}</button>`;
  }).join('');
  updateDock();
}
function updateDock() {
  $$('.dock-item').forEach(b => { const w = WM.get(b.dataset.open); b.classList.toggle('open', !!w); b.classList.toggle('minimized', !!w && w.classList.contains('min')); });
}
function renderClassic() {
  const ids = ['profile', 'skills', 'projects', 'timeline', 'certifs', 'veille', 'synthese', 'contact'];
  $('#classic').innerHTML = ids.map(id => `<section id="${id}" aria-label="${esc(t(SECTIONS[id].key))}">${R[id]()}</section>`).join('') +
    `<p class="classic-footer"><button data-open="legal">${t('nav.legal')}</button><button data-open="privacy">${t('nav.privacy')}</button><button data-open="security">${t('nav.security')}</button></p>`;
}

/* ==========================================================================
   Horloges
   ========================================================================== */
function tick() {
  const tz = PROFILE.timezone;
  $('#clockRun').textContent = fmtTime(tz);
  $('#dateRun').textContent = fmtDate(tz);
  $('#clockYou').textContent = fmtTime();
  $('#dateYou').textContent = fmtDate();
  $('#topClock').textContent = fmtTime(tz, { second: undefined }) + ' RUN';
}

/* ==========================================================================
   Fond animé : constellation réseau pastel
   ========================================================================== */
function background() {
  const c = $('#bg'), ctx = c.getContext('2d');
  let W, H, dpr, nodes = [], raf, mouse = { x: -999, y: -999 };
  const colors = () => { const cs = getComputedStyle(document.documentElement); return ['--lav', '--mint', '--peach', '--pink', '--sky'].map(v => cs.getPropertyValue(v).trim()); };
  let pal = colors();
  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    c.width = W * dpr; c.height = H * dpr; c.style.width = W + 'px'; c.style.height = H + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(110, (W * H) / 14000));
    nodes = Array.from({ length: count }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: Math.random() * 1.6 + .4, c: Math.floor(Math.random() * 5) }));
  }
  function frame() {
    ctx.clearRect(0, 0, W, H);
    const light = S.theme === 'light';
    for (const n of nodes) {
      if (!S.calm) { n.x += n.vx; n.y += n.vy; }
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
      const dx = n.x - mouse.x, dy = n.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 120 && !S.calm) { n.x += dx / d * .6; n.y += dy / d * .6; }
    }
    ctx.lineWidth = .6;
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 130) { ctx.globalAlpha = (1 - d / 130) * (light ? .25 : .22); ctx.strokeStyle = pal[a.c]; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
    }
    for (const n of nodes) { ctx.globalAlpha = light ? .55 : .8; ctx.fillStyle = pal[n.c]; ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(frame);
  }
  resize(); frame();
  addEventListener('resize', resize);
  addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(raf); else frame(); });
  new MutationObserver(() => { pal = colors(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}

/* ==========================================================================
   Introduction
   ========================================================================== */
function boot(done) {
  const el = $('#boot');
  let seen = false;
  try { seen = sessionStorage.getItem('lw.booted') === '1'; } catch { /* ignoré */ }
  if (seen || S.calm) { el.classList.add('done'); el.remove(); done(); return; }
  const lines = ['boot.l1', 'boot.l2', 'boot.l3', 'boot.l4', 'boot.l5'];
  const ol = $('#bootLines'), bar = $('#bootBar');
  let i = 0, finished = false, timer;
  const finish = () => {
    if (finished) return; finished = true; clearTimeout(timer);
    try { sessionStorage.setItem('lw.booted', '1'); } catch { /* ignoré */ }
    el.classList.add('done'); setTimeout(() => el.remove(), 700); done();
  };
  const step = () => {
    if (i < lines.length) {
      const li = document.createElement('li');
      li.textContent = t(lines[i]) + (i === 1 ? ' : ' + PROFILE.handle : '');
      ol.appendChild(li); i++; bar.style.width = (i / lines.length * 100) + '%';
      timer = setTimeout(step, 380 + Math.random() * 220);
    } else timer = setTimeout(finish, 650);
  };
  $('#bootSkip').addEventListener('click', finish);
  addEventListener('keydown', finish, { once: true });
  timer = setTimeout(step, 450);
}

/* ==========================================================================
   Évènements
   ========================================================================== */
let lastDock = { id: null, t: 0 };
function bindEvents() {
  document.addEventListener('click', e => {
    const tgt = e.target;
    const open = tgt.closest('[data-open]');
    if (open) {
      // Double-clic (ou double-tap) sur une icône du dock : réduit la fenêtre
      if (open.classList.contains('dock-item')) {
        const id = open.dataset.open, now = Date.now(), w = WM.get(id);
        if (w && lastDock.id === id && now - lastDock.t < 380 && now - (+w.dataset.opened || 0) > 380) {
          w.classList.add('min'); const top = WM.top(); if (top) WM.focus(top); updateDock();
          lastDock = { id: null, t: 0 }; return;
        }
        lastDock = { id, t: now };
      }
      WM.open(open.dataset.open); return;
    }
    const proj = tgt.closest('[data-project]');
    if (proj) { e.preventDefault(); WM.open('project:' + proj.dataset.project); return; }
    const act = tgt.closest('.win-ctrls button');
    if (act) {
      const w = act.closest('.win');
      if (act.dataset.act === 'close') WM.close(w);
      if (act.dataset.act === 'min') { w.classList.add('min'); const top = WM.top(); if (top) WM.focus(top); }
      if (act.dataset.act === 'max') w.classList.toggle('max');
      return;
    }
    const f = tgt.closest('[data-filter]');
    if (f) {
      S.filter = f.dataset.filter;
      const scope = f.closest('.win-body, section');
      scope.innerHTML = R.projects();
      return;
    }
    const seg = tgt.closest('.seg button');
    if (seg) { setPref(seg.parentElement.dataset.set, seg.dataset.v); return; }
    const cp = tgt.closest('[data-copy]');
    if (cp) { navigator.clipboard?.writeText(cp.dataset.copy).then(() => { cp.textContent = t('g.copied'); }); return; }
    if (tgt.closest('[data-clear]')) { Store.clear(); S.ach.clear(); toast(`<div>${t('privacy.cleared')}</div>`); return; }
    if (tgt.closest('[data-print]')) { window.print(); return; }
  });

  $('#langSelect').addEventListener('change', e => setPref('lang', e.target.value));
  $('#themeBtn').addEventListener('click', () => setPref('theme', S.theme === 'dark' ? 'light' : 'dark'));
  $('#chromeBtn').addEventListener('click', () => setPref('chrome', cycle(['mac', 'win', 'linux'], S.chrome)));
  $('#viewBtn').addEventListener('click', () => setPref('view', S.view === 'classic' ? 'desktop' : 'classic'));
  $('#helpBtn').addEventListener('click', () => WM.open('help'));
  $('#brandBtn').addEventListener('click', () => { $$('.win').forEach(w => w.classList.add('min')); updateDock(); if (S.view === 'classic') setPref('view', 'desktop'); });
  $('#exploreBtn').addEventListener('click', () => WM.open('profile'));
  tapSecret($('#brandBtn')); tapSecret($('.hud-core'));
  $('#quickProjects').addEventListener('click', () => WM.open('projects'));
  $('#quickNova').addEventListener('click', () => WM.open('assistant'));

  const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let kpos = 0;
  document.addEventListener('keydown', e => {
    kpos = e.key === konami[kpos] ? kpos + 1 : (e.key === konami[0] ? 1 : 0);
    if (kpos === konami.length) { kpos = 0; secret(); }
    if (e.key === 'Escape') { WM.close(WM.top()); return; }
    if (e.target.matches('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (/^[1-9]$/.test(k)) { WM.open(SECTION_ORDER[+k - 1]); e.preventDefault(); }
    else if (k === 't' || k === 'T') { WM.open('terminal'); e.preventDefault(); }
    else if (k === 'n' || k === 'N') { WM.open('assistant'); e.preventDefault(); }
    else if (k === 'd' || k === 'D') setPref('theme', S.theme === 'dark' ? 'light' : 'dark');
    else if (k === 'l' || k === 'L') setPref('lang', cycle(LANGS.map(l => l.code), S.lang));
    else if (k === '?') WM.open('help');
  });
}

/* Code secret : Konami au clavier, 7 taps sur le logo, ou « konami » dans le terminal */
function secret() {
  unlock('konami');
  document.body.animate([{ filter: 'hue-rotate(0)' }, { filter: 'hue-rotate(360deg)' }], { duration: 1600 });
}
function tapSecret(el) {
  let taps = 0, timer;
  el.addEventListener('click', () => {
    taps++; clearTimeout(timer);
    timer = setTimeout(() => { taps = 0; }, 1500);
    if (taps >= 7) { taps = 0; secret(); }
  });
}

/* Repères du HUD */
function hudTicks() {
  const g = $('.hud .ticks');
  let s = '';
  for (let i = 0; i < 60; i++) {
    const a = i / 60 * Math.PI * 2, r1 = 176, r2 = i % 5 ? 182 : 188;
    s += `<line x1="${200 + Math.cos(a) * r1}" y1="${200 + Math.sin(a) * r1}" x2="${200 + Math.cos(a) * r2}" y2="${200 + Math.sin(a) * r2}"/>`;
  }
  g.innerHTML = s;
}

/* ==========================================================================
   Démarrage
   ========================================================================== */
function init() {
  WM.layer = $('#windows');
  $('#langSelect').innerHTML = LANGS.map(l => `<option value="${l.code}">${l.short}</option>`).join('');
  hudTicks();
  applyTheme(); applyChrome(); applyCalm();
  applyLang();
  bindEvents();
  background();
  tick(); setInterval(tick, 1000);
  boot(() => {
    unlock('hello');
    const h = location.hash.slice(1);
    if (h && SECTIONS[h]) { if (S.view === 'classic' && $('#' + h)) $('#' + h).scrollIntoView(); else WM.open(h); }
  });
}
document.addEventListener('DOMContentLoaded', init);
