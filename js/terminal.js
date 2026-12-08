/* Terminal interactif */
'use strict';
window.Terminal = (() => {
  const out = [];          // lignes HTML déjà affichées
  const hist = [];         // historique des commandes
  let hpos = 0;
  let refresh = () => {};
  const started = Date.now();
  const eggs = new Set(Store.get('eggs', []));
  const later = (lines, step = 350, start = 0) => lines.forEach((l, i) => setTimeout(() => { out.push(l); refresh(); }, start + i * step));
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
    help: { d: 'liste des commandes / commands', run: () => [`<span class="h">${L().help} :</span>`, ...Object.entries(CMDS).filter(([, c]) => !c.hidden).map(([k, c]) => `  <span class="p">${k.padEnd(13)}</span><span class="m">${c.d}</span>`), '', '<span class="w">🤫 Des commandes cachées existent… tape « secrets » pour suivre ta chasse.</span>'] },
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
    sudo: { d: '', hidden: true, egg: true, run: () => { unlock('sudo'); return [`<span class="e">[sudo] ${esc(L().sudo)}</span>`]; } },
    certs: { d: 'mes certifications', run: () => CERTIFS.map(c => `<span class="p">[✓]</span> ${esc(c.name)} <span class="m">— ${esc(c.issuer)}${c.date ? ', ' + esc(c.date) : ''}${c.score ? ' · ' + esc(c.score) : ''}</span>`) },
    uptime: { d: 'temps passé sur le portfolio', run: () => { const m = Math.floor((Date.now() - started) / 60000), sec = Math.floor((Date.now() - started) / 1000) % 60; return [`up ${m} min ${sec} s — merci pour le temps passé ici 🙏`]; } },
    cv: { d: 'ouvrir le CV', run: () => { setTimeout(() => WM.open('cv'), 150); return ['<span class="m">ouverture du CV…</span>']; } },
    nova: { d: "parler à l'assistante NOVA", run: () => { setTimeout(() => WM.open('assistant'), 150); return ['<span class="m">NOVA se réveille…</span>']; } },
    secrets: { d: 'combien de secrets as-tu trouvés ? (--reveal pour tricher)', run: a => {
      if (a[0] === '--reveal' || a[0] === '-r') {
        const list = Object.entries(CMDS).filter(([, c]) => c.egg);
        return ['<span class="w">⚠ Mode triche activé. Voici toutes les commandes cachées :</span>',
          ...list.map(([k]) => `  ${eggs.has(k) ? '<span class="p">[x]</span>' : '<span class="m">[ ]</span>'} ${k}`),
          '<span class="m">Astuce : cowsay accepte un texte, ex. « cowsay salut ». Alias : hello, salut, café, moo.</span>'];
      }
      const total = Object.values(CMDS).filter(c => c.egg).length;
      return [`<span class="h">${eggs.size} / ${total}</span> commandes cachées trouvées.`, eggs.size < total ? '<span class="m">Indices : films de hackers, trains, vaches, café, grands classiques du jeu vidéo… ou « secrets --reveal » pour tricher.</span>' : '<span class="p">Tu as tout trouvé. Respect. 🏆</span>'];
    } },
    matrix: { d: '', hidden: true, egg: true, run: () => { setTimeout(matrixRain, 100); return ['<span class="p">Wake up, Lucas…</span>']; } },
    hack: { d: '', hidden: true, egg: true, run: () => {
      const tgt = 'mainframe.local';
      later([
        `<span class="m">[*] Initialisation de l'attaque sur ${tgt}…</span>`,
        '[*] Contournement du pare-feu ......... <span class="p">OK</span>',
        '[*] Injection du payload ............... <span class="p">OK</span>',
        '[*] Décryptage des mots de passe ....... <span class="w">█████████░ 92%</span>',
        '[*] Accès root ......................... <span class="p">ACCORDÉ</span>',
        '<span class="e">[!] Alerte : un jury de BTS vous observe.</span>',
        '<span class="h">Je plaisante 😄 Ici, on ne fait que du hacking éthique, dans un labo, avec autorisation.</span>'
      ], 450);
      return [];
    } },
    disco: { d: '', hidden: true, egg: true, run: () => { const on = document.body.classList.toggle('disco'); return [on ? '🪩 Mode disco activé ! (retape « disco » pour arrêter)' : 'Mode disco désactivé.']; } },
    flip: { d: '', hidden: true, egg: true, run: () => { document.body.animate([{ transform: 'none' }, { transform: 'rotate(180deg)' }, { transform: 'rotate(180deg)' }, { transform: 'none' }], { duration: 2600, easing: 'ease-in-out' }); return ['(╯°□°)╯︵ ┻━┻']; } },
    sl: { d: '', hidden: true, egg: true, run: () => { steamTrain(); return []; } },
    cowsay: { d: '', hidden: true, egg: true, run: a => {
      const msg = a.join(' ') || 'Meuh. Pense à mettre à jour ton pare-feu.';
      const line = '─'.repeat(msg.length + 2);
      return [` ╭${line}╮`, ` │ ${esc(msg)} │`, ` ╰${line}╯`, '        \\   ^__^', '         \\  (oo)\\_______', '            (__)\\       )\\/\\', '                ||----w |', '                ||     ||'];
    } },
    fortune: { d: '', hidden: true, egg: true, run: () => {
      const f = [
        'Un mot de passe, c\'est comme une brosse à dents : on ne le prête pas et on le change régulièrement.',
        'Le maillon faible d\'un système, c\'est souvent celui qui est assis devant le clavier.',
        'Pas de sauvegarde testée = pas de sauvegarde.',
        'Le pare-feu le plus sûr est débranché. Il est aussi le plus inutile.',
        'Mets à jour aujourd\'hui ce que l\'attaquant exploitera demain.',
        'Le MFA ne rend pas invincible, mais il décourage beaucoup de monde.',
        'Un bon pentester pense comme un attaquant et écrit comme un auditeur.',
        'Il n\'y a pas de cloud, juste l\'ordinateur de quelqu\'un d\'autre.',
        'Chiffre d\'abord, pose les questions ensuite.',
        'La meilleure faille est celle qu\'on trouve avant les autres.'
      ];
      return ['🥠 ' + esc(f[Math.floor(Math.random() * f.length)])];
    } },
    coffee: { d: '', hidden: true, egg: true, run: () => ['      ( (', '       ) )', '    ........', '    |      |]', '    \\      /', "     `----'", '<span class="e">HTTP 418 — I\'m a teapot.</span> Pas de café ici, que du thé. ☕'] },
    '42': { d: '', hidden: true, egg: true, run: () => ['La réponse à la grande question sur la vie, l\'univers et le reste.', '<span class="m">…mais quelle était la question ?</span>'] },
    ssh: { d: '', hidden: true, egg: true, run: a => [`ssh: connect to host ${esc(a[0] || 'jury')} port 22: <span class="e">Connection refused</span>`, '<span class="m">Pour accéder au jury, il faudra passer par l\'oral. 😉</span>'] },
    selfdestruct: { d: '', hidden: true, egg: true, run: () => {
      later(['<span class="e">⚠ AUTODESTRUCTION DANS 3…</span>', '<span class="e">2…</span>', '<span class="e">1…</span>'], 800);
      setTimeout(() => { document.body.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(-8px,4px)' }, { transform: 'translate(8px,-4px)' }, { transform: 'translate(-6px,-3px)' }, { transform: 'translate(0,0)' }], { duration: 500, iterations: 2 }); out.push('<span class="p">…Annulé. On a eu chaud. Les sauvegardes sont intactes. 😮‍💨</span>'); refresh(); }, 2500);
      return [];
    } },
    jarvis: { d: '', hidden: true, egg: true, run: () => { setTimeout(() => WM.open('assistant'), 900); return ['<span class="m">JARVIS a été renommé NOVA. Redirection…</span>']; } },
    bonjour: { d: '', hidden: true, egg: true, run: () => [`Bonjour ! 👋 Il est ${fmtTime(PROFILE.timezone, { second: undefined })} à La Réunion. Tape « help » pour commencer.`] },
    konami: { d: '', hidden: true, egg: true, run: () => { setTimeout(secret, 100); return ['<span class="p">↑ ↑ ↓ ↓ ← → ← → B A</span>', '<span class="m">Old school.</span>']; } },
    rm: { d: '', hidden: true, egg: true, run: () => ['<span class="e">rm: permission denied — nice try 😉</span>'] }
  };

  function exec(line) {
    const raw = line.trim();
    out.push(`${PROMPT} ${esc(raw)}`);
    if (!raw) return;
    hist.push(raw); hpos = hist.length;
    const [cmd, ...args] = raw.split(/\s+/);
    const ALIAS = { hello: 'bonjour', salut: 'bonjour', hi: 'bonjour', 'self-destruct': 'selfdestruct', cafe: 'coffee', 'café': 'coffee', moo: 'cowsay' };
    const key = ALIAS[cmd.toLowerCase()] || cmd.toLowerCase();
    const c = CMDS[key];
    if (c && c.egg && !eggs.has(key)) {
      eggs.add(key); Store.set('eggs', [...eggs]);
      const total = Object.values(CMDS).filter(x => x.egg).length;
      if (eggs.size >= 5) unlock('eggs');
      if (eggs.size >= total) unlock('eggsall');
    }
    const res = c ? c.run(args) : [`<span class="e">${esc(cmd)}: ${L().nf}</span> <span class="m">(help)</span>`];
    if (res) out.push(...res);
  }

  function paint(el) {
    const body = $('.win-body', el);
    body.innerHTML = `<div class="term-out"></div><div class="term-line">${PROMPT}<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="commande"></div>`;
    const outEl = $('.term-out', body), input = $('input', body);
    const sync = () => { outEl.innerHTML = out.join('\n'); body.scrollTop = body.scrollHeight; };
    refresh = () => { if (outEl.isConnected) sync(); };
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

  function matrixRain() {
    if (S.calm) return;
    const c = document.createElement('canvas');
    c.style.cssText = 'position:fixed;inset:0;z-index:850;pointer-events:none;transition:opacity 1s';
    document.body.appendChild(c);
    const x = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight, fs = 16;
    const cols = Math.ceil(W / fs), drops = Array(cols).fill(0).map(() => Math.random() * -40);
    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789LUCASWEBER';
    const pal = ['#c4b5fd', '#99f6e4', '#fdba8c', '#f9a8d4', '#a5d8ff'];
    let raf;
    const draw = () => {
      x.fillStyle = 'rgba(10,12,22,.12)'; x.fillRect(0, 0, W, H);
      x.font = fs + 'px monospace';
      drops.forEach((d, i) => {
        x.fillStyle = pal[i % pal.length];
        x.fillText(chars[Math.floor(Math.random() * chars.length)], i * fs, d * fs);
        drops[i] = d * fs > H && Math.random() > .975 ? 0 : d + 1;
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    setTimeout(() => { c.style.opacity = '0'; setTimeout(() => { cancelAnimationFrame(raf); c.remove(); }, 1000); }, 5000);
  }

  function steamTrain() {
    const art = ['      ====        ________                ___________ ', '  _D _|  |_______/        \\__I_I_____===__|_________| ', '   |(_)---  |   H\\________/ |   |        =|___ ___|   ', '   /     |  |   H  |  |     |   |         ||_| |_||   ', '  |      |  |   H  |__--------------------| [___] |   ', '  | ________|___H__/__|_____/[][]~\\_______|       |   ', '  |/ |   |-----------I_____I [][] []  D   |=======|__ ', '__/ =| o |=-~~\\  /~~\\  /~~\\  /~~\\ ____Y___________|__ ', ' |/-=|___|=    ||    ||    ||    |_____/~\\___/        ', '  \\_/      \\O=====O=====O=====O_/      \\_/            '];
    const width = 64, idx = out.length;
    out.push('');
    let pos = width;
    const tick = setInterval(() => {
      out[idx] = art.map(l => (' '.repeat(Math.max(0, pos)) + l).slice(Math.max(0, -pos), Math.max(0, -pos) + width)).join('\n');
      refresh();
      pos -= 2;
      if (pos < -art[0].length) { clearInterval(tick); out[idx] = '<span class="m">🚂 Tchou tchou ! (tu voulais taper « ls », non ?)</span>'; refresh(); }
    }, 60);
  }

  return {
    mount(el) {
      if (!out.length) { out.push(`<span class="h">${esc(t('term.welcome'))}</span>`, ''); exec('neofetch'); out.splice(2, 1); }
      unlock('terminal');
      paint(el);
    }
  };
})();
