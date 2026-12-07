/* Terminal interactif */
'use strict';
window.Terminal = (() => {
  const out = [];          // lignes HTML déjà affichées
  const hist = [];         // historique des commandes
  let hpos = 0;
  const PROMPT = `<span class="p">${PROFILE.handle.toLowerCase()}@portfolio:~$</span>`;
  const T = {
    fr: { help: 'Commandes disponibles', nf: 'commande introuvable', sudo: "Bien tenté. Cet incident sera signalé… à Lucas.", usage: 'usage', opened: 'ouverture de', unknown: 'section inconnue' },
    en: { help: 'Available commands', nf: 'command not found', sudo: 'Nice try. This incident will be reported… to Lucas.', usage: 'usage', opened: 'opening', unknown: 'unknown section' },
    es: { help: 'Comandos disponibles', nf: 'comando no encontrado', sudo: 'Buen intento. Este incidente será reportado… a Lucas.', usage: 'uso', opened: 'abriendo', unknown: 'sección desconocida' },
    ja: { help: '利用可能なコマンド', nf: 'コマンドが見つかりません', sudo: 'いい試みです。この件は Lucas に報告されます…', usage: '使い方', opened: '開いています', unknown: '不明なセクション' },
    ru: { help: 'Доступные команды', nf: 'команда не найдена', sudo: 'Хорошая попытка. Об инциденте будет сообщено… Лукасу.', usage: 'использование', opened: 'открываю', unknown: 'неизвестный раздел' }
  };
  const L = () => T[S.lang] || T.en;

  const CMDS = {
    help: { d: 'liste des commandes / commands', run: () => [`<span class="h">${L().help} :</span>`, ...Object.entries(CMDS).filter(([, c]) => !c.hidden).map(([k, c]) => `  <span class="p">${k.padEnd(13)}</span><span class="m">${c.d}</span>`)] },
    whoami: { d: 'qui suis-je / who am I', run: () => [`${esc(PROFILE.name)} — ${esc(tx(PROFILE.role))}`, `<span class="m">${esc(tx(PROFILE.location))}</span>`] },
    about: { d: 'à propos / about', run: () => [esc(tx(PROFILE.bio))] },
    ls: { d: 'lister les réalisations / list projects', run: () => PROJECTS.map(p => `<span class="term-link" data-project="${esc(p.id)}">${p.id.padEnd(18)}</span><span class="m">[${p.type}]</span> ${esc(tx(p.title))}`) },
    cat: { d: 'cat <projet> — détails', run: a => {
      const p = PROJECTS.find(x => x.id === a[0]);
      if (!p) return [`<span class="w">${L().usage}: cat &lt;${PROJECTS.map(x => x.id).join('|')}&gt;</span>`];
      return [`<span class="h"># ${esc(tx(p.title))}</span>  <span class="m">${esc(p.period)}</span>`, esc(tx(p.summary)), ...p.tasks.map(x => `  • ${esc(tx(x))}`), `<span class="m">stack: ${p.tech.map(esc).join(', ')} · E5: ${p.skills.join(' ')}</span>`];
    } },
    open: { d: 'open <section> — ouvrir une fenêtre', run: a => {
      const id = a[0];
      if (!id || !SECTIONS[id]) return [`<span class="w">${L().usage}: open &lt;${Object.keys(SECTIONS).join('|')}&gt;</span>`];
      setTimeout(() => WM.open(id), 150);
      return [`<span class="m">${L().opened} ${id}…</span>`];
    } },
    skills: { d: 'compétences / skills', run: () => SKILL_SPACES.flatMap(sp => [`<span class="h">${esc(tx(sp.title))}</span>`, ...sp.skills.map(([n, v]) => `  ${n.padEnd(18)} ${'█'.repeat(Math.round(v / 10))}${'░'.repeat(10 - Math.round(v / 10))} ${v}%`)]) },
    contact: { d: 'me contacter / contact', run: () => [...[PROFILE.email, PROFILE.email2].filter(Boolean).map(m => `mail   ${esc(m)}`), `github ${esc(PROFILE.github)}`, PROFILE.linkedin ? `linkedin ${esc(PROFILE.linkedin)}` : ''].filter(Boolean) },
    neofetch: { d: 'infos système', run: () => {
      const art = ['██╗     ██╗    ██╗', '██║     ██║    ██║', '██║     ██║ █╗ ██║', '██║     ██║███╗██║', '███████╗╚███╔███╔╝', '╚══════╝ ╚══╝╚══╝ '];
      const info = [`<span class="h">${PROFILE.handle}</span>@portfolio`, '-----------------', `<span class="p">OS</span>      NOVARIS Portfolio 1.0`, `<span class="p">Shell</span>   lw-sh 0.9`, `<span class="p">Option</span>  BTS SIO SISR`, `<span class="p">Focus</span>   Cyber · Réseau · Dev`, `<span class="p">Lang</span>    ${S.lang.toUpperCase()} (fr/en/es/ja/ru)`, `<span class="p">Theme</span>   ${S.theme} · ${S.chrome}`];
      return info.map((l, i) => `<span class="h">${(art[i] || '').padEnd(21)}</span>${l}`);
    } },
    date: { d: 'date et heure', run: () => [`RUN  ${fmtDate(PROFILE.timezone)} ${fmtTime(PROFILE.timezone)}`, `YOU  ${fmtDate()} ${fmtTime()}`] },
    lang: { d: 'lang <fr|en|es|ja|ru>', run: a => { if (!LANGS.some(l => l.code === a[0])) return [`<span class="w">${L().usage}: lang fr|en|es|ja|ru</span>`]; setTimeout(() => setPref('lang', a[0]), 50); return ['ok']; } },
    theme: { d: 'theme <dark|light>', run: a => { setPref('theme', a[0] === 'light' || a[0] === 'dark' ? a[0] : (S.theme === 'dark' ? 'light' : 'dark')); return ['ok']; } },
    chrome: { d: 'chrome <mac|win|linux>', run: a => { setPref('chrome', ['mac', 'win', 'linux'].includes(a[0]) ? a[0] : cycle(['mac', 'win', 'linux'], S.chrome)); return ['ok']; } },
    nmap: { d: 'scan (simulation)', run: () => ['Starting Nmap (simulation) against portfolio.local', 'PORT    STATE  SERVICE', '22/tcp  closed ssh', '80/tcp  closed http', '443/tcp open   https  (GitHub Pages)', '<span class="m">Aucune surface d\'attaque exposée. Le site est statique. 🛡</span>'] },
    ping: { d: 'ping <hôte> (simulation)', run: a => { const h = esc(a[0] || 'lucas'); return [1, 2, 3].map(i => `64 bytes from ${h}: icmp_seq=${i} ttl=64 time=${(Math.random() * 20 + 4).toFixed(1)} ms`); } },
    achievements: { d: 'succès débloqués', run: () => ACHIEVEMENTS.map(a => `${S.ach.has(a.id) ? '<span class="p">[x]</span>' : '<span class="m">[ ]</span>'} ${esc(tx(a.title))}`) },
    history: { d: 'historique', run: () => hist.map((h, i) => `  ${String(i + 1).padStart(3)}  ${esc(h)}`) },
    echo: { d: 'echo <texte>', run: a => [esc(a.join(' '))] },
    clear: { d: "effacer l'écran / clear", run: () => { out.length = 0; return null; } },
    exit: { d: 'fermer le terminal', run: () => { setTimeout(() => WM.close(WM.get('terminal')), 200); return ['logout']; } },
    sudo: { d: '', hidden: true, run: () => { unlock('sudo'); return [`<span class="e">[sudo] ${esc(L().sudo)}</span>`]; } },
    konami: { d: '', hidden: true, run: () => { setTimeout(secret, 100); return ['<span class="p">↑ ↑ ↓ ↓ ← → ← → B A</span>', '<span class="m">Old school.</span>']; } },
    rm: { d: '', hidden: true, run: () => ['<span class="e">rm: permission denied — nice try 😉</span>'] }
  };

  function exec(line) {
    const raw = line.trim();
    out.push(`${PROMPT} ${esc(raw)}`);
    if (!raw) return;
    hist.push(raw); hpos = hist.length;
    const [cmd, ...args] = raw.split(/\s+/);
    const c = CMDS[cmd.toLowerCase()];
    const res = c ? c.run(args) : [`<span class="e">${esc(cmd)}: ${L().nf}</span> <span class="m">(help)</span>`];
    if (res) out.push(...res);
  }

  function paint(el) {
    const body = $('.win-body', el);
    body.innerHTML = `<div class="term-out"></div><div class="term-line">${PROMPT}<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="commande"></div>`;
    const outEl = $('.term-out', body), input = $('input', body);
    const sync = () => { outEl.innerHTML = out.join('\n'); body.scrollTop = body.scrollHeight; };
    sync();
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') { exec(input.value); input.value = ''; sync(); }
      else if (e.key === 'ArrowUp') { if (hpos > 0) input.value = hist[--hpos]; e.preventDefault(); }
      else if (e.key === 'ArrowDown') { hpos = Math.min(hist.length, hpos + 1); input.value = hist[hpos] || ''; e.preventDefault(); }
      else if (e.key === 'Tab') {
        e.preventDefault();
        const parts = input.value.split(' ');
        const pool = parts.length === 1 ? Object.keys(CMDS).filter(k => !CMDS[k].hidden) : parts[0] === 'cat' ? PROJECTS.map(p => p.id) : parts[0] === 'open' ? Object.keys(SECTIONS) : [];
        const m = pool.filter(k => k.startsWith(parts[parts.length - 1]));
        if (m.length === 1) { parts[parts.length - 1] = m[0]; input.value = parts.join(' ') + ' '; }
        else if (m.length > 1) { out.push(`${PROMPT} ${esc(input.value)}`, `<span class="m">${m.join('  ')}</span>`); sync(); }
      } else if (e.key === 'l' && e.ctrlKey) { e.preventDefault(); out.length = 0; sync(); }
      if (e.key !== 'Escape') e.stopPropagation();
    });
    body.addEventListener('click', ev => { if (!ev.target.closest('[data-project]') && !getSelection().toString()) input.focus(); });
    input.focus({ preventScroll: true });
  }

  return {
    mount(el) {
      if (!out.length) { out.push(`<span class="h">${esc(t('term.welcome'))}</span>`, ''); exec('neofetch'); out.splice(2, 1); }
      unlock('terminal');
      paint(el);
    }
  };
})();
