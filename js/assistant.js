/* NOVA — assistante scriptée (aucune API, aucune donnée envoyée) */
'use strict';
window.Nova = (() => {
  const log = []; // { who: 'me'|'bot', html }
  const NT = {
    fr: { plan: 'Après le BTS : une L3 en alternance en cybersécurité à La Réunion, puis un master en cybersécurité (spécialités hacking éthique et IA), et à long terme un doctorat à la croisée de l\'IA et de la cybersécurité.', projects: 'Voici les réalisations de Lucas :', skills: 'Lucas travaille sur quatre espaces :', veille: 'Sa veille suit trois axes :', contact: 'Pour joindre Lucas :', cv: 'Son CV est disponible en version interactive et PDF.', exp: 'Son parcours :', certs: 'Ses certifications :', syn: 'Le tableau de synthèse E5 croise ses réalisations avec les 6 compétences du bloc 1.', who: 'Lucas Weber est étudiant en BTS SIO option SISR, en alternance à La Réunion, et vise la cybersécurité, avec une spécialisation en hacking éthique et en IA.', hello: 'Bonjour ! Que voulez-vous savoir sur Lucas ?', open: 'Ouvrir', found: 'Projet trouvé :', thanks: 'Avec plaisir !' },
    en: { plan: "After the BTS: a work-study cyber bachelor's (L3) on Réunion Island, then a cybersecurity master's (ethical hacking and AI), and long term a PhD where AI meets cybersecurity.", projects: "Here are Lucas's projects:", skills: 'Lucas works across four spaces:', veille: 'His tech watch follows three axes:', contact: 'To reach Lucas:', cv: 'His resume is available as an interactive page and a PDF.', exp: 'His path:', certs: 'His certifications:', syn: 'The E5 summary table maps his projects to the 6 block-1 skills.', who: 'Lucas Weber is a BTS SIO (networks & systems) work-study student on Réunion Island, aiming for cybersecurity, specialising in ethical hacking and AI.', hello: 'Hi! What would you like to know about Lucas?', open: 'Open', found: 'Project found:', thanks: 'My pleasure!' },
    es: { plan: 'Después del BTS: una L3 en alternancia en ciberseguridad en La Reunión, luego un máster en hacking ético e IA y, a largo plazo, un doctorado entre IA y ciberseguridad.', projects: 'Estos son los proyectos de Lucas:', skills: 'Lucas trabaja en cuatro espacios:', veille: 'Su vigilancia sigue tres ejes:', contact: 'Para contactar con Lucas:', cv: 'Su CV está disponible en versión interactiva y PDF.', exp: 'Su trayectoria:', certs: 'Sus certificaciones:', syn: 'El cuadro E5 relaciona sus proyectos con las 6 competencias del bloque 1.', who: 'Lucas Weber estudia el BTS SIO (redes y sistemas) en alternancia en La Reunión y apunta a la ciberseguridad, especializándose en hacking ético e IA.', hello: '¡Hola! ¿Qué quieres saber sobre Lucas?', open: 'Abrir', found: 'Proyecto encontrado:', thanks: '¡Con gusto!' },
    ja: { plan: 'BTS の後は、レユニオンで企業研修型の L3、続いてエシカルハッキングと AI の修士、長期的には AI とセキュリティの博士号。', projects: 'Lucas のプロジェクト：', skills: 'Lucas の4つの領域：', veille: '技術ウォッチの3つの軸：', contact: 'Lucas への連絡方法：', cv: '履歴書はインタラクティブ版と PDF があります。', exp: '経歴：', certs: '資格：', syn: 'E5 一覧表は実績とブロック1の6能力を対応付けています。', who: 'Lucas Weber はレユニオン島で企業研修をしながら BTS SIO（ネットワーク・システム）を学ぶ学生で、サイバーセキュリティ、特にエシカルハッキングと AI を目指しています。', hello: 'こんにちは！Lucas について何を知りたいですか？', open: '開く', found: '見つかったプロジェクト：', thanks: 'どういたしまして！' },
    ru: { plan: 'После BTS: L3 с практикой по кибербезопасности на Реюньоне, затем магистратура по этичному хакингу и ИИ, а в перспективе — докторантура на стыке ИИ и кибербезопасности.', projects: 'Проекты Лукаса:', skills: 'Лукас работает в четырёх направлениях:', veille: 'Его мониторинг охватывает три направления:', contact: 'Как связаться с Лукасом:', cv: 'Резюме доступно в интерактивном виде и в PDF.', exp: 'Его путь:', certs: 'Его сертификаты:', syn: 'Таблица E5 связывает проекты с 6 компетенциями блока 1.', who: 'Лукас Вебер — студент BTS SIO (сети и системы) с практикой на Реюньоне, цель — кибербезопасность со специализацией в этичном хакинге и ИИ.', hello: 'Привет! Что вы хотите узнать о Лукасе?', open: 'Открыть', found: 'Найден проект:', thanks: 'Пожалуйста!' }
  };
  const N = () => NT[S.lang] || NT.en;
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const btn = (id, label) => `<button class="btn small" data-open="${id}">${esc(label || N().open)} →</button>`;
  const pbtn = p => `<button class="btn small" data-project="${esc(p.id)}">${esc(tx(p.title))}</button>`;

  const PROJECT_KEYS = {
    'ap7-gsb': ['ap7', 'ap 7', 'gsb', 'dmz', 'portail', 'captive', 'laravel', 'pfsense'],
    'cub-stormshield': ['stormshield', 'utm', 'cub', 'edimbourg', 'edinburgh'],
    'glpi-ocs': ['glpi', 'ocs', 'inventaire', 'inventory', 'helpdesk', 'ticket', 'parc'],
    'zabbix-dslam': ['zabbix', 'dslam', 'snmp', 'supervision', 'monitoring'],
    'labo-cyber': ['labo', 'lab ', 'vmware', 'vlan', 'pfsense'],
    'nova-lingua': ['lingua', 'japonais', 'japanese', 'langue', 'language'],
    'darknet-atlas': ['darknet', 'dark web', 'tor ', 'osint', 'threat'],
    'nova': ['nova ', 'jarvis', 'ia local'],
    'novaris-cad': ['rust', 'cad', 'cao', 'novaris'],
    'portfolio': ['portfolio', 'site', 'github pages']
  };
  const INTENTS = [
    ['plan', ['avenir', 'futur', 'doctorat', 'phd', 'master', 'licence', 'l3', 'etudes', 'objectif', 'goal', 'career', 'carriere', 'projet pro', 'future', 'futuro', '将来', 'будущ', 'план']],
    ['hello', ['bonjour', 'salut', 'hello', 'hi ', 'hey', 'hola', 'こんにちは', 'привет', 'coucou']],
    ['thanks', ['merci', 'thank', 'gracias', 'ありがとう', 'спасибо']],
    ['syn', ['e5', 'synthese', 'tableau', 'summary', 'cuadro', '一覧', 'таблиц', 'bloc', 'block']],
    ['cv', ['cv', 'resume', 'curriculum', '履歴', 'резюме']],
    ['contact', ['contact', 'mail', 'joindre', 'reach', 'linkedin', 'contacto', '連絡', 'контакт', 'связ']],
    ['veille', ['veille', 'watch', 'vigilancia', 'ウォッチ', 'мониторинг', 'actualit', 'news']],
    ['certs', ['certif', '資格', 'сертиф', 'anssi', 'cisco', 'cnil', 'rgpd', 'gdpr', 'diplome', 'badge']],
    ['exp', ['alternance', 'experience', 'parcours', 'stage', 'entreprise', 'trayectoria', '経歴', 'опыт', 'путь', 'work', 'job']],
    ['skills', ['competence', 'skill', 'compet', 'habilidad', 'スキル', 'навык', 'savoir', 'cyber', 'reseau', 'network', ' ia ', ' ai ', 'intelligence artificielle', 'hacking']],
    ['projects', ['projet', 'project', 'realisation', 'proyecto', 'プロジェクト', '実績', 'проект']],
    ['who', ['qui', 'who', 'quien', '誰', 'кто', 'lucas', 'presente', 'about']]
  ];

  function answer(q) {
    const n = ' ' + norm(q) + ' ';
    // 1) projet précis
    const hits = Object.entries(PROJECT_KEYS).filter(([, ks]) => ks.some(k => n.includes(k))).map(([id]) => PROJECTS.find(p => p.id === id)).filter(Boolean);
    if (hits.some(p => p.id === 'nova-lingua')) hits.splice(0, hits.length, ...hits.filter(p => p.id !== 'nova'));
    if (hits.length === 1) { const p = hits[0]; return `<b>${N().found}</b> ${esc(tx(p.title))}<br>${esc(tx(p.summary))}<br><span class="tl-when">${p.tech.map(esc).join(' · ')}</span><div class="acts">${pbtn(p)}</div>`; }
    if (hits.length > 1) return `${N().projects}<div class="acts">${hits.map(pbtn).join('')}</div>`;
    // 2) intention générale
    const intent = (INTENTS.find(([, ks]) => ks.some(k => n.includes(k))) || [])[0];
    switch (intent) {
      case 'plan': return `${N().plan}<div class="acts">${btn('profile')}</div>`;
      case 'hello': return N().hello;
      case 'thanks': return N().thanks;
      case 'projects': return `${N().projects}<div class="acts">${PROJECTS.map(pbtn).join('')}</div>`;
      case 'skills': return `${N().skills}<br>${SKILL_SPACES.map(s => `• <b>${esc(tx(s.title))}</b> — ${s.skills.slice(0, 3).map(x => esc(x[0])).join(', ')}`).join('<br>')}<div class="acts">${btn('skills')}</div>`;
      case 'veille': return `${N().veille}<br>${VEILLE.axes.map(a => `• ${esc(tx(a.title))}`).join('<br>')}<div class="acts">${btn('veille')}</div>`;
      case 'contact': return `${N().contact}<br>${[PROFILE.email, PROFILE.email2].filter(Boolean).map(esc).join('<br>')}<br>GitHub : @${esc(PROFILE.handle)}<div class="acts">${btn('contact')}</div>`;
      case 'cv': return `${N().cv}<div class="acts">${btn('cv')}</div>`;
      case 'exp': return `${N().exp}<br>${TIMELINE.map(e => `• ${esc(tx(e.title).replace(/TODO\s*:?/g, '…'))}`).join('<br>')}<div class="acts">${btn('timeline')}</div>`;
      case 'certs': return `${N().certs}<br>${CERTIFS.map(c => `• ${esc(c.name)} — ${esc(c.issuer)}${c.date ? ' (' + esc(c.date) + ')' : ''}`).join('<br>')}<div class="acts">${btn('certifs')}</div>`;
      case 'syn': return `${N().syn}<div class="acts">${btn('synthese')}</div>`;
      case 'who': return `${N().who}<div class="acts">${btn('profile')}</div>`;
      default: return esc(t('nova.fallback'));
    }
  }

  function paint(el) {
    const body = $('.win-body', el);
    body.innerHTML = `
      <div class="nova-head"><span class="nova-orb"></span><div><b>NOVA</b><br><span class="tl-when">${esc(t('nav.assistant'))} · offline · 0 tracker</span></div></div>
      <div class="nova-log" aria-live="polite">${log.map(m => `<div class="msg ${m.who}">${m.html}</div>`).join('')}</div>
      <div class="nova-chips">${t('nova.chips').split('|').map(c => `<button class="chip" data-ask="${esc(c)}">${esc(c)}</button>`).join('')}</div>
      <form class="nova-form"><input type="text" placeholder="${esc(t('nova.placeholder'))}" aria-label="${esc(t('nova.placeholder'))}" maxlength="200"><button class="btn primary small" type="submit">${esc(t('nova.send'))}</button></form>`;
    const logEl = $('.nova-log', body), input = $('input', body);
    logEl.scrollTop = logEl.scrollHeight;
    const ask = q => {
      if (!q.trim()) return;
      log.push({ who: 'me', html: esc(q) });
      logEl.insertAdjacentHTML('beforeend', `<div class="msg me">${esc(q)}</div><div class="msg bot typing"><span></span><span></span><span></span></div>`);
      logEl.scrollTop = logEl.scrollHeight;
      unlock('nova');
      setTimeout(() => {
        const html = answer(q);
        log.push({ who: 'bot', html });
        const typing = $('.typing', logEl);
        if (typing) { typing.classList.remove('typing'); typing.innerHTML = html; }
        logEl.scrollTop = logEl.scrollHeight;
      }, 450 + Math.random() * 400);
    };
    $('form', body).addEventListener('submit', e => { e.preventDefault(); ask(input.value); input.value = ''; });
    $$('[data-ask]', body).forEach(b => b.addEventListener('click', () => ask(b.dataset.ask)));
    input.addEventListener('keydown', e => { if (e.key !== 'Escape') e.stopPropagation(); });
    if (innerWidth > 860) setTimeout(() => input.focus({ preventScroll: true }), 30);
  }

  return {
    mount(el) {
      if (!log.length) log.push({ who: 'bot', html: esc(t('nova.hello')) });
      paint(el);
    }
  };
})();
