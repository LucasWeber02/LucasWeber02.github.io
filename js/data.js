/* ==========================================================================
   DONNÉES DU PORTFOLIO — c'est le SEUL fichier à modifier pour le contenu.
   Chaque texte traduit s'écrit L(fr, en, es, ja, ru).
   Tout ce qui est marqué TODO est à compléter.
   ========================================================================== */
'use strict';
const L = (fr, en, es, ja, ru) => ({ fr, en, es, ja, ru });

const PROFILE = {
  name: 'Lucas Weber',
  handle: 'LucasWeber02',
  initials: 'LW',
  location: L('La Réunion, France', 'Réunion Island, France', 'La Reunión, Francia', 'レユニオン島（フランス）', 'Реюньон, Франция'),
  timezone: 'Indian/Reunion',
  // Indicateur de disponibilité : 'available' | 'busy' | 'open'
  status: 'open',
  statusText: L(
    'En alternance — ouvert aux opportunités cyber',
    'Work-study — open to cybersecurity opportunities',
    'En alternancia — abierto a oportunidades en ciberseguridad',
    '企業研修中 — サイバーセキュリティの機会を募集中',
    'Учёба с практикой — открыт для предложений в кибербезопасности'
  ),
  role: L(
    'Étudiant BTS SIO option SISR · Futur ingénieur en cybersécurité — hacking éthique & IA',
    'BTS SIO student (Networks & Systems) · Future cybersecurity engineer — ethical hacking & AI',
    'Estudiante BTS SIO (Redes y Sistemas) · Futuro ingeniero en ciberseguridad — hacking ético e IA',
    'BTS SIO 学生（ネットワーク・システム専攻）· サイバーセキュリティエンジニア志望 — エシカルハッキング＆AI',
    'Студент BTS SIO (сети и системы) · Будущий инженер по кибербезопасности — этичный хакинг и ИИ'
  ),
  bio: L(
    "Je suis en BTS Services Informatiques aux Organisations, option Solutions d'Infrastructure, Systèmes et Réseaux, en alternance. Je construis, je casse et je sécurise : pare-feux, supervision, inventaire de parc, laboratoire virtualisé. Mon objectif : devenir ingénieur en cybersécurité, spécialisé en hacking éthique et en intelligence artificielle, pour trouver les failles avant les vrais attaquants.",
    "I'm a work-study student in the French BTS SIO, specialising in infrastructure, systems and networks. I build, break and secure: firewalls, monitoring, asset management, a virtual lab. My goal: become a cybersecurity engineer specialising in ethical hacking and artificial intelligence, finding flaws before real attackers do.",
    'Estudio el BTS SIO en alternancia, especialidad infraestructura, sistemas y redes. Construyo, rompo y aseguro: cortafuegos, supervisión, inventario, laboratorio virtual. Mi objetivo: ser ingeniero en ciberseguridad, especializado en hacking ético e inteligencia artificial.',
    'フランスの BTS SIO（インフラ・システム・ネットワーク専攻）を企業研修と並行して学んでいます。ファイアウォール、監視、資産管理、仮想ラボを構築し、壊し、守ります。目標は、エシカルハッキングと人工知能を専門とするセキュリティエンジニアになることです。',
    'Учусь на BTS SIO по специальности «инфраструктура, системы и сети», совмещая учёбу с работой. Строю, ломаю и защищаю: межсетевые экраны, мониторинг, учёт оборудования, виртуальная лаборатория. Моя цель — стать инженером по кибербезопасности со специализацией в этичном хакинге и искусственном интеллекте.'
  ),
  // TODO : à compléter (laisser '' pour masquer)
  email: 'lucas.weber974@yahoo.com',
  email2: 'weberlucas2@icloud.com',
  linkedin: '',
  github: 'https://github.com/LucasWeber02',
  cvPdf: 'assets/docs/CV-Lucas-Weber.pdf',          // TODO : déposer le PDF
  synthesePdf: 'assets/docs/Tableau-de-synthese-E5.pdf' // TODO : déposer le PDF
};

/* Langues parlées (CV) */
const SPOKEN = [
  { name: L('Français', 'French', 'Francés', 'フランス語', 'Французский'), level: L('Courant', 'Fluent', 'Fluido', '流暢', 'Свободно') },
  { name: L('Anglais', 'English', 'Inglés', '英語', 'Английский'), level: L('B2', 'B2', 'B2', 'B2', 'B2') },
  { name: L('Japonais', 'Japanese', 'Japonés', '日本語', 'Японский'), level: L('Débutant (en apprentissage)', 'Beginner (learning)', 'Principiante (aprendiendo)', '初級（学習中）', 'Начальный (изучаю)') },
  { name: L('Russe', 'Russian', 'Ruso', 'ロシア語', 'Русский'), level: L('Débutant (en apprentissage)', 'Beginner (learning)', 'Principiante (aprendiendo)', '初級（学習中）', 'Начальный (изучаю)') }
];

/* Centres d'intérêt (CV) */
const INTERESTS = [
  L('Jeux vidéo : stratégie, concentration, persévérance', 'Video games: strategy, focus, perseverance', 'Videojuegos: estrategia, concentración', 'ゲーム：戦略・集中・粘り強さ', 'Видеоигры: стратегия, концентрация'),
  L('Football : esprit d\'équipe', 'Football: team spirit', 'Fútbol: espíritu de equipo', 'サッカー：チームワーク', 'Футбол: командный дух'),
  L('Culture japonaise : mangas, animes, traditions', 'Japanese culture: manga, anime, traditions', 'Cultura japonesa: manga, anime', '日本文化：漫画・アニメ・伝統', 'Японская культура: манга, аниме'),
  L('Cinéma : horreur, Marvel, Disney', 'Cinema: horror, Marvel, Disney', 'Cine: terror, Marvel, Disney', '映画：ホラー、マーベル、ディズニー', 'Кино: ужасы, Marvel, Disney')
];
const DRIVING = L('Permis B', 'Driving licence (B)', 'Carné de conducir B', '普通自動車免許', 'Водительские права (B)');

/* Projet professionnel (feuille de route) — state : 'now' | 'next' | 'goal' */
const ROADMAP = [
  { when: '2025 → 2027', state: 'now', title: L('BTS SIO SISR en alternance', 'BTS SIO (Networks & Systems), work-study', 'BTS SIO (Redes y Sistemas), alternancia', 'BTS SIO（ネットワーク・システム）企業研修', 'BTS SIO (сети и системы), с практикой'), text: L('Bases solides en systèmes, réseaux et sécurité.', 'Solid foundations in systems, networks and security.', 'Bases sólidas en sistemas, redes y seguridad.', 'システム・ネットワーク・セキュリティの基礎。', 'Прочная база в системах, сетях и безопасности.') },
  { when: '2027 → 2028', state: 'next', title: L('Licence 3 en alternance — cybersécurité', 'Bachelor (L3), work-study — cybersecurity', 'Licenciatura (L3) en alternancia — ciberseguridad', '学士3年（L3）企業研修 — サイバーセキュリティ', 'Бакалавриат (L3) с практикой — кибербезопасность'), text: L("Je recherche une alternance en cybersécurité à La Réunion pour la rentrée 2027.", 'Looking for a cybersecurity work-study position on Réunion Island for autumn 2027.', 'Busco una alternancia en ciberseguridad en La Reunión para 2027.', '2027年度、レユニオンでのサイバーセキュリティ企業研修先を探しています。', 'Ищу практику в кибербезопасности на Реюньоне с осени 2027.') },
  { when: '2028 → 2030', state: 'next', title: L('Master en cybersécurité', "Master's in cybersecurity", 'Máster en ciberseguridad', 'サイバーセキュリティ修士', 'Магистратура по кибербезопасности'), text: L('Cybersécurité au sens large (défense, réseaux, gouvernance), avec deux spécialités : hacking éthique (pentest, red team) et IA appliquée à la sécurité.', 'Cybersecurity as a whole (defence, networks, governance), with two specialities: ethical hacking (pentest, red team) and AI for security.', 'Ciberseguridad en general (defensa, redes, gobernanza), con dos especialidades: hacking ético e IA aplicada a la seguridad.', 'サイバーセキュリティ全般（防御・ネットワーク・ガバナンス）に加え、エシカルハッキングとセキュリティへの AI 応用を専門に。', 'Кибербезопасность в целом (защита, сети, управление) и две специализации: этичный хакинг и ИИ для безопасности.') },
  { when: L('Objectif long terme', 'Long-term goal', 'Objetivo a largo plazo', '長期目標', 'Долгосрочная цель'), state: 'goal', title: L('Doctorat en cybersécurité', 'PhD in cybersecurity', 'Doctorado en ciberseguridad', 'サイバーセキュリティ博士', 'Докторантура по кибербезопасности'), text: L("Une thèse à la croisée de l'IA et du hacking éthique (sécurité des modèles d'IA, attaques et défenses assistées par IA), par exemple en partenariat avec une entreprise (CIFRE).", 'A thesis where AI meets ethical hacking (AI model security, AI-assisted attack and defence), for instance industry-partnered (CIFRE).', 'Una tesis entre IA y hacking ético (seguridad de modelos de IA, ataques y defensas con IA), por ejemplo en empresa (CIFRE).', 'AI とエシカルハッキングの交差点で研究（AI モデルの安全性、AI を使った攻撃と防御）。例えば企業連携型（CIFRE）。', 'Диссертация на стыке ИИ и этичного хакинга (безопасность моделей ИИ, атаки и защита с ИИ), например с компанией (CIFRE).') }
];

/* Compétences du bloc 1 évaluées à l'épreuve E5 */
const BTS_SKILLS = [
  { id: 'C1', label: L('Gérer le patrimoine informatique', 'Manage IT assets', 'Gestionar el patrimonio informático', 'IT資産の管理', 'Управление ИТ-активами'), details: [{ fr: 'Recenser et identifier les ressources numériques', en: 'Inventory and identify digital resources' }, { fr: 'Exploiter des référentiels, normes et standards adoptés par le prestataire informatique', en: "Use the IT provider's frameworks, norms and standards" }, { fr: "Mettre en place et vérifier les niveaux d'habilitation associés à un service", en: 'Set up and check access rights for a service' }, { fr: "Vérifier les conditions de la continuité d'un service informatique", en: 'Check IT service continuity' }, { fr: 'Gérer des sauvegardes', en: 'Manage backups' }, { fr: "Vérifier le respect des règles d'utilisation des ressources numériques", en: 'Check compliance with IT usage rules' }] },
  { id: 'C2', label: L("Répondre aux incidents et aux demandes d'assistance et d'évolution", 'Handle incidents and support/change requests', 'Responder a incidencias y solicitudes de soporte', 'インシデント・サポート要求への対応', 'Обработка инцидентов и запросов поддержки'), details: [{ fr: 'Collecter, suivre et orienter des demandes', en: 'Collect, track and route requests' }, { fr: 'Traiter des demandes concernant les services réseau et système, applicatifs', en: 'Handle network, system and application service requests' }, { fr: 'Traiter des demandes concernant les applications', en: 'Handle application requests' }] },
  { id: 'C3', label: L("Développer la présence en ligne de l'organisation", "Develop the organisation's online presence", 'Desarrollar la presencia en línea', 'オンラインプレゼンスの構築', 'Развитие онлайн-присутствия организации'), details: [{ fr: "Participer à la valorisation de l'image de l'organisation sur les médias numériques en tenant compte du cadre juridique et des enjeux économiques", en: "Promote the organisation's image online within legal and economic constraints" }, { fr: "Référencer les services en ligne de l'organisation et mesurer leur visibilité", en: "List the organisation's online services and measure their visibility" }, { fr: "Participer à l'évolution d'un site Web exploitant les données de l'organisation", en: "Help evolve a website using the organisation's data" }] },
  { id: 'C4', label: L('Travailler en mode projet', 'Work in project mode', 'Trabajar en modo proyecto', 'プロジェクト型で働く', 'Проектная работа'), details: [{ fr: "Analyser les objectifs et les modalités d'organisation d'un projet", en: "Analyse a project's goals and organisation" }, { fr: 'Planifier les activités', en: 'Plan activities' }, { fr: "Évaluer les indicateurs de suivi d'un projet et analyser les écarts", en: 'Assess project indicators and analyse gaps' }] },
  { id: 'C5', label: L('Mettre à disposition des utilisateurs un service informatique', 'Deliver an IT service to users', 'Poner un servicio informático a disposición', 'ユーザーへのITサービス提供', 'Предоставление ИТ-сервиса пользователям'), details: [{ fr: "Réaliser les tests d'intégration et d'acceptation d'un service", en: 'Run integration and acceptance tests' }, { fr: 'Déployer un service', en: 'Deploy a service' }, { fr: "Accompagner les utilisateurs dans la mise en place d'un service", en: 'Support users when a service is rolled out' }] },
  { id: 'C6', label: L('Organiser son développement professionnel', 'Manage own professional development', 'Organizar su desarrollo profesional', '自己の職業能力開発', 'Профессиональное развитие'), details: [{ fr: "Mettre en place son environnement d'apprentissage personnel", en: 'Build a personal learning environment' }, { fr: 'Mettre en œuvre des outils et stratégies de veille informationnelle', en: 'Use tech-watch tools and strategies' }, { fr: 'Gérer son identité professionnelle', en: "Manage one's professional identity" }, { fr: 'Développer son projet professionnel', en: "Develop one's career plan" }] }
];

/* Espaces de compétences : level de 0 à 100 */
const SKILL_SPACES = [
  {
    id: 'cyber', color: 'lavender',
    title: L('Cybersécurité', 'Cybersecurity', 'Ciberseguridad', 'サイバーセキュリティ', 'Кибербезопасность'),
    desc: L('Filtrage, segmentation, durcissement, défense.', 'Filtering, segmentation, hardening, defence.', 'Filtrado, segmentación, bastionado, defensa.', 'フィルタリング、セグメンテーション、ハードニング、防御。', 'Фильтрация, сегментация, харденинг, защита.'),
    skills: [['pfSense', 70], ['Stormshield UTM', 60], ['DMZ / VLAN', 65], ['Portail captif', 60], ['Hardening Linux', 50], ['Veille CVE', 55]]
  },
  {
    id: 'network', color: 'mint',
    title: L('Ingénierie réseau', 'Networking Engineering', 'Ingeniería de redes', 'ネットワークエンジニアリング', 'Сетевая инженерия'),
    desc: L('Concevoir, superviser et faire vivre le réseau.', 'Design, monitor and run the network.', 'Diseñar, supervisar y operar la red.', 'ネットワークの設計・監視・運用。', 'Проектирование, мониторинг и эксплуатация сети.'),
    skills: [['TCP/IP & routage', 70], ['Zabbix / SNMP', 65], ['VMware', 65], ['Debian / Linux', 70], ['GLPI / OCS', 65], ['DNS / DHCP', 60]]
  },
  {
    id: 'ai', color: 'pink',
    title: L('Intelligence artificielle', 'Artificial intelligence', 'Inteligencia artificial', '人工知能', 'Искусственный интеллект'),
    desc: L("Utiliser l'IA, et la sécuriser.", 'Use AI, and secure it.', 'Usar la IA y asegurarla.', 'AI を使い、AI を守る。', 'Использовать ИИ и защищать его.'),
    skills: [['LLM en local (NOVA)', 50], ['Python pour l\'IA', 45], ['Prompt engineering', 60], ['Sécurité des IA (prompt injection)', 35]]
  },
  {
    id: 'dev', color: 'peach',
    title: L('Développement', 'Development', 'Desarrollo', '開発', 'Разработка'),
    desc: L("Automatiser et outiller l'infrastructure.", 'Automate and tool the infrastructure.', 'Automatizar e instrumentar la infraestructura.', 'インフラの自動化とツール化。', 'Автоматизация и инструменты для инфраструктуры.'),
    skills: [['HTML / CSS / JS', 70], ['Python', 55], ['Bash', 60], ['SQL / MariaDB', 60], ['Rust', 35], ['Git', 60]]
  }
];

/* Réalisations — type : 'cours' (AP/TD), 'pro' (alternance/stage), 'perso'
   skills : compétences du bloc 1 (pour le tableau de synthèse)
   docs : liens vers tes documents (procédures, CR, captures) — TODO */
const PROJECTS = [
  {
    id: 'ap7-gsb', type: 'cours', period: '11/2026 → 12/2026', featured: true,
    title: L('GSB Frais & DMZ (AP 7)', 'GSB Expenses & DMZ (AP 7)', 'GSB Gastos y DMZ (AP 7)', 'GSB 経費管理と DMZ（AP 7）', 'GSB «Расходы» и DMZ (AP 7)'),
    summary: L(
      "Prototype de l'application de frais GSB exposée dans une DMZ, avec portail captif pfSense. Projet en équipe de 3 (1 SISR, 2 SLAM).",
      'Prototype of the GSB expenses app exposed in a DMZ, with a pfSense captive portal. Team of 3 (1 infra, 2 dev).',
      'Prototipo de la app de gastos GSB expuesta en una DMZ, con portal cautivo pfSense. Equipo de 3.',
      'GSB 経費アプリを DMZ に公開し、pfSense のキャプティブポータルを構築。3人チーム。',
      'Прототип приложения расходов GSB в DMZ с captive-порталом pfSense. Команда из 3 человек.'
    ),
    context: L(
      "Contexte laboratoire pharmaceutique GSB. Mon rôle (SISR) : architecture réseau, segmentation LAN / DMZ / WAN, règles de filtrage et portail captif, pendant que l'équipe SLAM développe l'application Laravel.",
      'GSB pharmaceutical lab scenario. My role (infra): network design, LAN / DMZ / WAN segmentation, filtering rules and captive portal while the dev team built the Laravel app.',
      'Escenario del laboratorio GSB. Mi rol: arquitectura de red, segmentación LAN / DMZ / WAN, reglas de filtrado y portal cautivo; el equipo de desarrollo hizo la app Laravel.',
      '製薬会社 GSB の想定。担当はネットワーク設計、LAN / DMZ / WAN の分離、フィルタリングとキャプティブポータル。開発チームは Laravel アプリを担当。',
      'Сценарий фармлаборатории GSB. Моя роль: архитектура сети, сегментация LAN / DMZ / WAN, правила фильтрации и captive-портал; команда разработки делала приложение на Laravel.'
    ),
    tasks: [
      L('Conception du schéma réseau et du plan d\'adressage', 'Network diagram and addressing plan', 'Esquema de red y plan de direccionamiento', 'ネットワーク図とアドレス設計', 'Схема сети и план адресации'),
      L('Pare-feu pfSense : interfaces, NAT, règles LAN/DMZ', 'pfSense firewall: interfaces, NAT, LAN/DMZ rules', 'Cortafuegos pfSense: interfaces, NAT, reglas', 'pfSense：インターフェース、NAT、ルール', 'pfSense: интерфейсы, NAT, правила LAN/DMZ'),
      L('Portail captif et tests de recette', 'Captive portal and acceptance tests', 'Portal cautivo y pruebas de aceptación', 'キャプティブポータルと受入テスト', 'Captive-портал и приёмочные тесты')
    ],
    tech: ['pfSense', 'DMZ', 'NAT', 'Laravel', 'Debian'],
    skills: ['C1', 'C4', 'C5'],
    docs: [] // ex : { label: 'Compte rendu', url: 'assets/docs/ap7-cr.pdf' }
  },
  {
    id: 'cub-stormshield', type: 'cours', period: '2026',
    title: L('UTM Stormshield — contexte CUB', 'Stormshield UTM — CUB case', 'UTM Stormshield — caso CUB', 'Stormshield UTM — CUB ケース', 'UTM Stormshield — кейс CUB'),
    summary: L(
      "Mise en place d'un UTM Stormshield pour l'agence d'Édimbourg (FW-Edimbourg) d'une organisation multi-sites.",
      'Deploying a Stormshield UTM for the Edinburgh branch (FW-Edimbourg) of a multi-site organisation.',
      'Despliegue de un UTM Stormshield para la agencia de Edimburgo (FW-Edimbourg).',
      '多拠点組織のエディンバラ支社（FW-Edimbourg）に Stormshield UTM を導入。',
      'Развёртывание UTM Stormshield для филиала в Эдинбурге (FW-Edimbourg).'
    ),
    context: L(
      'Série de TD du bloc 3 : chaque étudiant administre le pare-feu d\'une agence et l\'interconnecte au siège.',
      'Block 3 lab series: each student runs one branch firewall and connects it to headquarters.',
      'Serie de prácticas: cada estudiante administra el cortafuegos de una agencia y lo conecta a la sede.',
      'ブロック3の演習：各学生が支社のファイアウォールを管理し本社と接続。',
      'Серия практик блока 3: каждый студент администрирует МСЭ филиала и связывает его с головным офисом.'
    ),
    tasks: [
      L('Configuration réseau et objets du firewall', 'Network setup and firewall objects', 'Red y objetos del cortafuegos', 'ネットワークとオブジェクト設定', 'Сеть и объекты МСЭ'),
      L('Politique de filtrage et de NAT', 'Filtering and NAT policy', 'Política de filtrado y NAT', 'フィルタリングと NAT ポリシー', 'Политика фильтрации и NAT'),
      L('Interconnexion avec le siège (TODO : détailler)', 'Link to headquarters (TODO)', 'Interconexión con la sede (TODO)', '本社との接続（TODO）', 'Связь с офисом (TODO)')
    ],
    tech: ['Stormshield', 'UTM', 'NAT', 'VPN'],
    skills: ['C1', 'C5'],
    docs: []
  },
  {
    id: 'glpi-ocs', type: 'cours', period: '09/2026',
    title: L('GLPI 11 + OCS Inventory NG', 'GLPI 11 + OCS Inventory NG', 'GLPI 11 + OCS Inventory NG', 'GLPI 11 + OCS Inventory NG', 'GLPI 11 + OCS Inventory NG'),
    summary: L(
      'Gestion de parc et helpdesk : GLPI 11 couplé à OCS Inventory sur Debian 13 / MariaDB, avec résolution des erreurs du plugin.',
      'Asset management and helpdesk: GLPI 11 with OCS Inventory on Debian 13 / MariaDB, including plugin troubleshooting.',
      'Gestión de parque y helpdesk: GLPI 11 con OCS Inventory en Debian 13 / MariaDB.',
      '資産管理とヘルプデスク：Debian 13 / MariaDB 上の GLPI 11 と OCS Inventory。',
      'Учёт оборудования и helpdesk: GLPI 11 и OCS Inventory на Debian 13 / MariaDB.'
    ),
    context: L(
      "Centraliser l'inventaire automatique des postes et le suivi des tickets. Installation du plugin ocsinventoryng depuis le marketplace et dépannage pas à pas (routes, droits MariaDB, import).",
      'Centralise automatic inventory and ticket tracking. Installed the ocsinventoryng plugin from the marketplace and fixed issues step by step (routes, MariaDB rights, import).',
      'Centralizar el inventario automático y los tickets. Plugin ocsinventoryng y depuración paso a paso.',
      '端末の自動インベントリとチケット管理を一元化。ocsinventoryng プラグインを導入し段階的にトラブル対応。',
      'Централизация автоматической инвентаризации и заявок. Плагин ocsinventoryng и пошаговое устранение ошибок.'
    ),
    tasks: [
      L('Installation GLPI 11 et bases MariaDB dédiées', 'GLPI 11 install and dedicated MariaDB databases', 'Instalación GLPI 11 y bases MariaDB', 'GLPI 11 と専用 MariaDB', 'Установка GLPI 11 и БД MariaDB'),
      L('Utilisateur SQL à privilèges minimaux pour OCS', 'Least-privilege SQL user for OCS', 'Usuario SQL con privilegios mínimos', '最小権限の SQL ユーザー', 'SQL-пользователь с минимальными правами'),
      L('Diagnostic des erreurs de synchronisation', 'Troubleshooting sync errors', 'Diagnóstico de errores de sincronización', '同期エラーの診断', 'Диагностика ошибок синхронизации')
    ],
    tech: ['GLPI', 'OCS Inventory', 'Debian 13', 'MariaDB', 'Apache'],
    skills: ['C1', 'C2', 'C5'],
    docs: []
  },
  {
    id: 'zabbix-dslam', type: 'pro', period: '10/2026',
    title: L('Supervision DSLAM avec Zabbix', 'DSLAM monitoring with Zabbix', 'Supervisión DSLAM con Zabbix', 'Zabbix による DSLAM 監視', 'Мониторинг DSLAM в Zabbix'),
    summary: L(
      "Supervision port par port d'un DSLAM en SNMP : débit et état des données, pas seulement up/down.",
      'Per-port SNMP monitoring of a DSLAM: throughput and data state, not just up/down.',
      'Supervisión SNMP puerto por puerto de un DSLAM: caudal y estado.',
      'DSLAM のポート単位 SNMP 監視：up/down だけでなくスループットと状態も。',
      'Мониторинг DSLAM по портам через SNMP: трафик и состояние, а не только up/down.'
    ),
    context: L(
      'TODO : préciser le contexte (alternance ?). Objectif : détecter au plus tôt les ports dégradés pour réduire le temps de résolution des incidents.',
      'TODO: add context. Goal: spot degraded ports early to cut incident resolution time.',
      'TODO: contexto. Objetivo: detectar puertos degradados pronto.',
      'TODO：背景を追記。目的：劣化ポートを早期検知し障害対応時間を短縮。',
      'TODO: контекст. Цель: раннее обнаружение деградации портов.'
    ),
    tasks: [
      L('Découverte des interfaces via SNMP (LLD)', 'Interface discovery via SNMP (LLD)', 'Descubrimiento SNMP (LLD)', 'SNMP によるインターフェース検出（LLD）', 'Обнаружение интерфейсов по SNMP (LLD)'),
      L('Items de débit et d\'état par port', 'Per-port throughput and state items', 'Ítems de caudal y estado por puerto', 'ポート別のスループットと状態', 'Метрики трафика и состояния по портам'),
      L('Déclencheurs et tableaux de bord', 'Triggers and dashboards', 'Disparadores y paneles', 'トリガーとダッシュボード', 'Триггеры и дашборды')
    ],
    tech: ['Zabbix', 'SNMP', 'DSLAM', 'LLD'],
    skills: ['C1', 'C2', 'C5'],
    docs: []
  },
  {
    id: 'labo-cyber', type: 'perso', period: '2026 →', featured: true,
    title: L('Laboratoire cyber personnel', 'Personal cyber lab', 'Laboratorio cibernético personal', '個人サイバーラボ', 'Личная киберлаборатория'),
    summary: L(
      'Lab virtualisé sous VMware derrière pfSense, avec VLAN dédié pour relier mon réseau perso en toute sécurité.',
      'VMware lab behind pfSense, with a dedicated VLAN to safely connect my home network.',
      'Laboratorio VMware tras pfSense, con VLAN dedicada para mi red personal.',
      'pfSense 配下の VMware ラボ。専用 VLAN で自宅ネットワークを安全に接続。',
      'Лаборатория на VMware за pfSense с выделенным VLAN для домашней сети.'
    ),
    context: L(
      "Un terrain d'entraînement pour tester attaques et défenses sans risque, et héberger mes propres services (dont l'assistant NOVA) accessibles à distance.",
      'A safe playground to test attacks and defences and host my own services (including the NOVA assistant), reachable remotely.',
      'Un entorno seguro para probar ataques y defensas y alojar mis servicios.',
      '攻撃と防御を安全に試し、自分のサービス（NOVA を含む）をホストする環境。',
      'Безопасный полигон для атак и защиты и хостинга своих сервисов (включая NOVA).'
    ),
    tasks: [
      L("Plan d'architecture et segmentation", 'Architecture plan and segmentation', 'Plan de arquitectura y segmentación', '構成設計とセグメンテーション', 'Архитектура и сегментация'),
      L('pfSense : VLAN, règles inter-zones', 'pfSense: VLANs, inter-zone rules', 'pfSense: VLAN y reglas', 'pfSense：VLAN とゾーン間ルール', 'pfSense: VLAN и межзонные правила'),
      L('Accès distant sécurisé', 'Secure remote access', 'Acceso remoto seguro', '安全なリモートアクセス', 'Защищённый удалённый доступ')
    ],
    tech: ['VMware', 'pfSense', 'VLAN', 'Linux'],
    skills: ['C5', 'C6'],
    docs: []
  },
  {
    id: 'nova', type: 'perso', period: '2026 →', featured: true,
    title: L('NOVA — assistant IA local', 'NOVA — local AI assistant', 'NOVA — asistente IA local', 'NOVA — ローカルAIアシスタント', 'NOVA — локальный ИИ-ассистент'),
    summary: L(
      "Assistant IA qui tourne en local (voix, actions sur le PC, mémoire), cœur de l'écosystème NOVA LIFE OS.",
      'A locally-run AI assistant (voice, PC actions, memory), core of the NOVA LIFE OS ecosystem.',
      'Asistente IA local (voz, acciones en el PC, memoria), núcleo de NOVA LIFE OS.',
      'ローカルで動く AI アシスタント（音声・PC操作・記憶）。NOVA LIFE OS の中核。',
      'Локальный ИИ-ассистент (голос, действия на ПК, память) — ядро NOVA LIFE OS.'
    ),
    context: L(
      "Projet personnel au long cours : garder mes données chez moi plutôt que dans le cloud. C'est aussi lui qui inspire l'assistant de ce portfolio.",
      'Long-running personal project: keep my data at home, not in the cloud. It also inspired this portfolio\'s assistant.',
      'Proyecto personal: mantener mis datos en casa. Inspiró el asistente de este portfolio.',
      '長期の個人プロジェクト：データをクラウドでなく手元に。本ポートフォリオのアシスタントの原型。',
      'Долгосрочный проект: данные остаются дома, а не в облаке. Вдохновил ассистента этого портфолио.'
    ),
    tasks: [
      L('Architecture modulaire et mémoire', 'Modular architecture and memory', 'Arquitectura modular y memoria', 'モジュール構成と記憶', 'Модульная архитектура и память'),
      L('Interaction vocale', 'Voice interaction', 'Interacción por voz', '音声インタラクション', 'Голосовое взаимодействие'),
      L('Déploiement versionné sur poste Windows', 'Versioned deployment on Windows', 'Despliegue versionado en Windows', 'Windows へのバージョン管理デプロイ', 'Версионное развёртывание на Windows')
    ],
    tech: ['Python', 'LLM local', 'Windows', 'Voix'],
    skills: ['C4', 'C6'],
    docs: []
  },
  {
    id: 'novaris-cad', type: 'perso', period: '10/2026 →',
    title: L('NOVARIS CAD', 'NOVARIS CAD', 'NOVARIS CAD', 'NOVARIS CAD', 'NOVARIS CAD'),
    summary: L(
      'Logiciel de CAO 3D paramétrique écrit en Rust : noyau géométrique, extrusion, maillage, éditeur d\'esquisses.',
      'Parametric 3D CAD software written in Rust: geometry kernel, extrusion, meshing, sketch editor.',
      'Software CAD 3D paramétrico en Rust: núcleo geométrico, extrusión, mallado.',
      'Rust 製のパラメトリック3D CAD：幾何カーネル、押し出し、メッシュ、スケッチ。',
      'Параметрическая 3D САПР на Rust: геометрическое ядро, выдавливание, сетка.'
    ),
    context: L(
      'Projet de développement ambitieux pour progresser en algorithmique et en architecture logicielle (workspace de 9 crates).',
      'An ambitious dev project to grow in algorithms and software architecture (9-crate workspace).',
      'Proyecto ambicioso para progresar en algoritmia y arquitectura (9 crates).',
      'アルゴリズムと設計力を伸ばすための意欲的な開発（9 クレート構成）。',
      'Амбициозный проект для роста в алгоритмах и архитектуре (9 крейтов).'
    ),
    tasks: [
      L('Architecture en crates', 'Crate-based architecture', 'Arquitectura en crates', 'クレート構成', 'Архитектура на крейтах'),
      L('Extrusion 2D → 3D et calcul de volume', '2D → 3D extrusion and volume', 'Extrusión 2D → 3D y volumen', '2D → 3D 押し出しと体積', 'Выдавливание 2D → 3D и объём'),
      L('Éditeur 2D et solveur de contraintes', '2D editor and constraint solver', 'Editor 2D y solucionador', '2D エディタと拘束ソルバ', '2D-редактор и решатель ограничений')
    ],
    tech: ['Rust', 'B-Rep', 'Mesh'],
    skills: ['C4', 'C6'],
    docs: []
  },
  {
    id: 'nova-lingua', type: 'perso', period: '11/2026 →',
    title: L('NOVA LINGUA', 'NOVA LINGUA', 'NOVA LINGUA', 'NOVA LINGUA', 'NOVA LINGUA'),
    summary: L(
      "Plateforme d'apprentissage du japonais et de l'anglais (Web, iOS, Android), gamifiée façon RPG japonais.",
      'Japanese and English learning platform (Web, iOS, Android), gamified like a Japanese RPG.',
      'Plataforma para aprender japonés e inglés (Web, iOS, Android), gamificada al estilo RPG japonés.',
      '日本語と英語の学習プラットフォーム（Web・iOS・Android）。和風RPGのようなゲーミフィケーション。',
      'Платформа для изучения японского и английского (Web, iOS, Android) с геймификацией в стиле японских RPG.'
    ),
    context: L(
      "« Learn the world. Master the language. » Projet full-stack mené en 10 étapes, de l'audit au déploiement, pour apprendre les langues que j'étudie moi-même.",
      '"Learn the world. Master the language." A full-stack project run in 10 stages, from audit to deployment, to learn the languages I study myself.',
      '«Learn the world. Master the language.» Proyecto full-stack en 10 etapas, de la auditoría al despliegue.',
      '「Learn the world. Master the language.」監査からデプロイまで10段階で進めるフルスタック開発。',
      '«Learn the world. Master the language.» Full-stack проект из 10 этапов — от аудита до развёртывания.'
    ),
    tasks: [
      L('Architecture monorepo Web + mobile', 'Web + mobile monorepo architecture', 'Arquitectura monorepo web + móvil', 'Web + モバイルのモノレポ構成', 'Монорепозиторий Web + мобильные'),
      L('API Python FastAPI et base PostgreSQL', 'Python FastAPI API and PostgreSQL database', 'API FastAPI y base PostgreSQL', 'FastAPI と PostgreSQL', 'API на FastAPI и PostgreSQL'),
      L('Conteneurs Docker et intégration continue', 'Docker containers and CI', 'Contenedores Docker e integración continua', 'Docker と CI', 'Docker и CI')
    ],
    tech: ['Next.js', 'React Native', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker', 'GitHub Actions'],
    skills: ['C4', 'C6'],
    docs: []
  },
  {
    id: 'darknet-atlas', type: 'perso', period: '11/2026 →',
    title: L('DARKNET ATLAS', 'DARKNET ATLAS', 'DARKNET ATLAS', 'DARKNET ATLAS', 'DARKNET ATLAS'),
    summary: L(
      'Plateforme de cyber-intelligence légale, éducative et défensive : comprendre le Dark Web, Tor, la threat intelligence et l\'OSINT.',
      'Legal, educational and defensive cyber-intelligence platform: understanding the Dark Web, Tor, threat intelligence and OSINT.',
      'Plataforma de ciberinteligencia legal, educativa y defensiva: Dark Web, Tor, threat intelligence y OSINT.',
      '合法・教育・防御目的のサイバーインテリジェンス基盤：ダークウェブ、Tor、脅威インテリジェンス、OSINT。',
      'Легальная образовательная и оборонительная платформа киберразведки: даркнет, Tor, threat intelligence и OSINT.'
    ),
    context: L(
      "« Explore the unknown. Understand the threat. » Vulgariser les menaces pour mieux s'en protéger, sans jamais faciliter d'usage malveillant.",
      '"Explore the unknown. Understand the threat." Explaining threats to better defend against them, never enabling misuse.',
      '«Explore the unknown. Understand the threat.» Divulgar las amenazas para protegerse mejor.',
      '「Explore the unknown. Understand the threat.」脅威を理解して守るための教材。悪用は一切想定しない。',
      '«Explore the unknown. Understand the threat.» Объяснять угрозы, чтобы лучше защищаться.'
    ),
    tasks: [
      L('Contenus pédagogiques sur Tor et le Dark Web', 'Educational content on Tor and the Dark Web', 'Contenidos sobre Tor y la Dark Web', 'Tor とダークウェブの教材', 'Материалы о Tor и даркнете'),
      L('Fiches menaces et threat intelligence', 'Threat sheets and threat intelligence', 'Fichas de amenazas', '脅威シートと脅威インテリジェンス', 'Карточки угроз'),
      L('Méthodologie OSINT éthique', 'Ethical OSINT methodology', 'Metodología OSINT ética', '倫理的 OSINT 手法', 'Этичная методология OSINT')
    ],
    tech: ['Threat intel', 'OSINT', 'Tor', 'Web'],
    skills: ['C6'],
    docs: []
  },
  {
    id: 'portfolio', type: 'cours', period: '12/2026 →',
    title: L('Ce portfolio', 'This portfolio', 'Este portfolio', 'このポートフォリオ', 'Это портфолио'),
    summary: L(
      'Site statique multilingue hébergé sur GitHub Pages : interface façon OS, terminal, assistant, sans aucun traceur.',
      'Multilingual static site on GitHub Pages: OS-style UI, terminal, assistant, zero trackers.',
      'Sitio estático multilingüe en GitHub Pages: interfaz tipo SO, terminal, sin rastreadores.',
      'GitHub Pages 上の多言語静的サイト：OS風UI、ターミナル、トラッカーなし。',
      'Многоязычный статический сайт на GitHub Pages: интерфейс как ОС, терминал, без трекеров.'
    ),
    context: L(
      "Support de l'épreuve E5. Pensé « secure by design » : politique CSP stricte, polices auto-hébergées, aucun cookie, aucune dépendance externe.",
      'Support for the E5 exam. Secure by design: strict CSP, self-hosted fonts, no cookies, no external dependencies.',
      'Soporte del examen E5. Seguro por diseño: CSP estricta, sin cookies ni dependencias externas.',
      'E5 試験用。セキュア・バイ・デザイン：厳格な CSP、自前フォント、Cookie・外部依存なし。',
      'Для экзамена E5. Безопасность by design: строгая CSP, свои шрифты, без cookie и внешних зависимостей.'
    ),
    tasks: [
      L('Conception UX et maquette', 'UX design and mock-up', 'Diseño UX y maqueta', 'UX 設計とモックアップ', 'UX и макет'),
      L('Développement HTML / CSS / JavaScript', 'HTML / CSS / JavaScript development', 'Desarrollo HTML / CSS / JS', 'HTML / CSS / JS 開発', 'Разработка HTML / CSS / JS'),
      L('Publication et versionnage via GitHub', 'Publishing and versioning on GitHub', 'Publicación y versionado en GitHub', 'GitHub で公開・バージョン管理', 'Публикация и версии на GitHub'),
      L("Développement assisté par Claude, l'IA d'Anthropic : conception, code et relecture, avec validation de chaque choix", "Built with Claude, Anthropic's AI: design, code and review, with every choice validated by me", 'Desarrollo asistido por Claude, la IA de Anthropic, validando cada decisión', 'Anthropic の AI「Claude」の支援で開発（設計・コード・レビュー、判断は自分で検証）', 'Разработка с помощью Claude, ИИ от Anthropic: дизайн, код и проверка, каждое решение проверено мной')
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages', 'CSP', 'Claude (IA)'],
    skills: ['C3', 'C4', 'C6'],
    docs: []
  }
];

/* Parcours (career timeline)
   ⚠ Alternance en milieu militaire : ne rien publier sur les missions sans l'accord du maître d'alternance. */
const TIMELINE = [
  { when: '09/2025 → 06/2027', kind: 'edu',
    title: L('BTS SIO option SISR — en alternance', 'BTS SIO (Networks & Systems) — work-study', 'BTS SIO (Redes y Sistemas) — alternancia', 'BTS SIO（ネットワーク・システム）— 企業研修', 'BTS SIO (сети и системы) — с практикой'),
    where: 'Lycée Marguerite Jauzelon (ex-Bellepierre) — Saint-Denis, La Réunion',
    text: L('Administration systèmes et réseaux, cybersécurité, support.', 'Systems and network administration, security, support.', 'Administración de sistemas y redes, seguridad, soporte.', 'システム・ネットワーク管理、セキュリティ、サポート。', 'Администрирование систем и сетей, безопасность, поддержка.') },
  { when: '18/08/2026 →', kind: 'pro',
    title: L('Alternance — ministère des Armées', 'Work-study — French Ministry of the Armed Forces', 'Alternancia — Ministerio de las Fuerzas Armadas', '企業研修 — フランス軍事省', 'Практика — Министерство вооружённых сил Франции'),
    where: 'DANZ La Réunion – Mayotte (ex-DIRISI)',
    text: L(
      "Contrat depuis le 18/08/2026, en entreprise depuis le 05/10/2026. Missions dans le numérique de la défense, non détaillées ici pour des raisons de confidentialité.",
      'Contract since 18/08/2026, on site since 05/10/2026. Defence IT duties, not detailed here for confidentiality reasons.',
      'Contrato desde el 18/08/2026, en la entidad desde el 05/10/2026. Misiones en el ámbito digital de defensa, no detalladas por confidencialidad.',
      '2026年8月18日契約、10月5日より配属。国防分野の IT 業務（機密保持のため詳細は非公開）。',
      'Контракт с 18.08.2026, на месте с 05.10.2026. Задачи в оборонной ИТ-сфере, без подробностей по соображениям конфиденциальности.') },
  { when: '25/05/2026 → 25/06/2026', kind: 'pro',
    title: L('Stage de première année', 'First-year internship', 'Prácticas de primer año', '1年次インターンシップ', 'Стажировка первого курса'),
    where: 'DSI Réunion',
    text: L('TODO : missions du stage (doc à venir).', 'TODO: internship tasks.', 'TODO: tareas.', 'TODO：業務内容。', 'TODO: задачи.') },
  { when: '11 → 12/2026', kind: 'ap',
    title: L('AP 7 — GSB Frais & DMZ', 'AP 7 — GSB Expenses & DMZ', 'AP 7 — GSB Gastos y DMZ', 'AP 7 — GSB 経費と DMZ', 'AP 7 — GSB и DMZ'),
    where: L('Îlot 3', 'Team 3', 'Grupo 3', 'チーム3', 'Группа 3'), text: L('Oral le 10/12/2026.', 'Oral exam on 10/12/2026.', 'Oral el 10/12/2026.', '2026年12月10日に口頭発表。', 'Защита 10.12.2026.') },
  { when: '09/2023 → 06/2025', kind: 'edu',
    title: L('Baccalauréat STI2D — mention Assez bien', 'STI2D baccalaureate (with honours)', 'Bachillerato STI2D — mención Bien', 'バカロレア STI2D（良）', 'Бакалавриат STI2D — с отличием'),
    where: 'Lycée Gustave Eiffel — Bordeaux',
    text: L('Sciences et technologies de l\'industrie et du développement durable.', 'Industrial science, technology and sustainable development.', 'Ciencias y tecnologías industriales y desarrollo sostenible.', '産業科学技術と持続可能な開発。', 'Промышленные науки, технологии и устойчивое развитие.') },
  { when: '11/2024 → 06/2025 · 12/2025 → 19/08/2026', kind: 'job',
    title: L('Employé polyvalent — McDonald\'s', 'Crew member — McDonald\'s', 'Empleado polivalente — McDonald\'s', 'クルー — マクドナルド', 'Сотрудник — McDonald\'s'),
    where: 'Saint-André-de-Cubzac, puis Saint-Denis',
    text: L('Contrat étudiant en parallèle des études : cuisine, hygiène, gestion des stocks, travail en équipe sous pression.', 'Student job alongside studies: kitchen, hygiene, stock management, teamwork under pressure.', 'Trabajo estudiantil: cocina, higiene, stock, trabajo en equipo bajo presión.', '学業と両立：調理、衛生、在庫管理、プレッシャー下のチームワーク。', 'Работа во время учёбы: кухня, гигиена, учёт запасов, командная работа.') }
];

/* Certifications — status : 'done' | 'progress' | 'planned' */
const CERTIFS = [
  { name: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy', status: 'done', date: '15/12/2025',
    img: 'assets/certifs/cisco-introduction-to-cybersecurity.png', pdf: 'assets/certifs/Cisco-Introduction-to-Cybersecurity-Lucas-Weber.pdf',
    desc: L('Menaces, attaques et vulnérabilités courantes, protection personnelle et protection des organisations, métiers de la cybersécurité.', 'Common threats, attacks and vulnerabilities, personal and organisational protection, cybersecurity careers.', 'Amenazas, ataques y vulnerabilidades comunes, protección personal y de organizaciones.', '一般的な脅威・攻撃・脆弱性、個人と組織の防御、セキュリティの職種。', 'Типичные угрозы, атаки и уязвимости, защита людей и организаций.') },
  { name: 'Atelier RGPD — Module 1 : le RGPD et ses notions clés', issuer: 'CNIL', status: 'done', date: '22/04/2026', score: '100 %',
    pdf: 'assets/certifs/CNIL-Atelier-RGPD-Module-1-Lucas-Weber.pdf',
    desc: L('Notions clés du RGPD : données personnelles, traitements, responsabilités, droits des personnes. Évaluation réussie à 100 %.', 'Key GDPR concepts: personal data, processing, accountability, data subject rights. Assessment passed with 100%.', 'Conceptos clave del RGPD. Evaluación superada al 100 %.', 'GDPR の基本概念。評価 100 % で合格。', 'Ключевые понятия GDPR. Тест сдан на 100 %.') }
];

/* Veille informationnelle (obligatoire à l'E5) */
const VEILLE = {
  axes: [
    { id: 'cyber', title: L('Cybersécurité', 'Cybersecurity', 'Ciberseguridad', 'サイバーセキュリティ', 'Кибербезопасность'),
      text: L('Vulnérabilités critiques, rançongiciels, alertes CERT-FR.', 'Critical vulnerabilities, ransomware, CERT-FR alerts.', 'Vulnerabilidades críticas, ransomware, alertas CERT-FR.', '重大脆弱性、ランサムウェア、CERT-FR 警報。', 'Критические уязвимости, вымогатели, оповещения CERT-FR.') },
    { id: 'ia', title: L('Intelligence artificielle', 'Artificial intelligence', 'Inteligencia artificial', '人工知能', 'Искусственный интеллект'),
      text: L("L'IA au service de l'attaque et de la défense.", 'AI used for both attack and defence.', 'La IA al servicio del ataque y la defensa.', '攻撃と防御の両面で使われる AI。', 'ИИ в атаке и защите.') },
    { id: 'hacking', title: L('Hacking éthique', 'Ethical hacking', 'Hacking ético', 'エシカルハッキング', 'Этичный хакинг'),
      text: L('Techniques offensives pour mieux défendre (CTF, write-ups).', 'Offensive techniques to defend better (CTF, write-ups).', 'Técnicas ofensivas para defender mejor (CTF).', 'より良く守るための攻撃技術（CTF、write-up）。', 'Наступательные техники для лучшей защиты (CTF).') }
  ],
  tools: ['Feedly / RSS', 'Google Alerts', 'X / Mastodon', 'Discord cyber'],
  sources: [
    { name: 'CERT-FR', url: 'https://www.cert.ssi.gouv.fr/' },
    { name: 'ANSSI', url: 'https://cyber.gouv.fr/' },
    { name: 'Cybermalveillance.gouv.fr', url: 'https://www.cybermalveillance.gouv.fr/' },
    { name: 'The Hacker News', url: 'https://thehackernews.com/' },
    { name: 'BleepingComputer', url: 'https://www.bleepingcomputer.com/' },
    { name: 'Zataz', url: 'https://www.zataz.com/' }
  ],
  // TODO : ajoute tes articles : { date: '2026-12-01', axis: 'cyber', title: '...', source: '...', url: '...', note: 'ce que j\'en retiens' }
  articles: []
};

/* Succès débloquables */
const ACHIEVEMENTS = [
  { id: 'hello', icon: '✦', title: L('Premier contact', 'First contact', 'Primer contacto', 'ファーストコンタクト', 'Первый контакт'), desc: L('Ouvrir le portfolio', 'Open the portfolio', 'Abrir el portfolio', 'ポートフォリオを開く', 'Открыть портфолио') },
  { id: 'terminal', icon: '>_', title: L('Hacker en herbe', 'Budding hacker', 'Hacker en ciernes', '駆け出しハッカー', 'Начинающий хакер'), desc: L('Ouvrir le terminal', 'Open the terminal', 'Abrir la terminal', 'ターミナルを開く', 'Открыть терминал') },
  { id: 'sudo', icon: '#', title: L('Accès refusé', 'Access denied', 'Acceso denegado', 'アクセス拒否', 'Доступ запрещён'), desc: L('Tenter un sudo', 'Try sudo', 'Intentar sudo', 'sudo を試す', 'Попробовать sudo') },
  { id: 'nova', icon: '◎', title: L('Conversation avec NOVA', 'Talk to NOVA', 'Hablar con NOVA', 'NOVA と会話', 'Разговор с NOVA'), desc: L("Poser une question à l'assistant", 'Ask the assistant a question', 'Preguntar al asistente', 'アシスタントに質問', 'Задать вопрос ассистенту') },
  { id: 'polyglot', icon: '文', title: L('Polyglotte', 'Polyglot', 'Políglota', 'ポリグロット', 'Полиглот'), desc: L('Changer de langue', 'Switch language', 'Cambiar de idioma', '言語を切り替える', 'Сменить язык') },
  { id: 'theme', icon: '◐', title: L('Côté obscur', 'Dark side', 'Lado oscuro', 'ダークサイド', 'Тёмная сторона'), desc: L('Changer de thème', 'Switch theme', 'Cambiar de tema', 'テーマを切り替える', 'Сменить тему') },
  { id: 'chrome', icon: '▣', title: L('Multi-OS', 'Multi-OS', 'Multi-SO', 'マルチOS', 'Мульти-ОС'), desc: L('Changer le style des fenêtres', 'Change the window style', 'Cambiar el estilo de ventanas', 'ウィンドウ様式を変更', 'Сменить стиль окон') },
  { id: 'explorer', icon: '✧', title: L('Explorateur', 'Explorer', 'Explorador', '探検家', 'Исследователь'), desc: L('Visiter 6 sections', 'Visit 6 sections', 'Visitar 6 secciones', '6つのセクションを訪問', 'Посетить 6 разделов') },
  { id: 'eggs', icon: '🥚', title: L("Chasseur d'easter eggs", 'Easter egg hunter', 'Cazador de easter eggs', 'イースターエッグハンター', 'Охотник за пасхалками'), desc: L('Trouver 5 commandes cachées', 'Find 5 hidden commands', 'Encontrar 5 comandos ocultos', '隠しコマンドを5つ発見', 'Найти 5 скрытых команд') },
  { id: 'eggsall', icon: '♛', title: L('Maître des secrets', 'Master of secrets', 'Maestro de los secretos', '秘密の達人', 'Мастер секретов'), desc: L('Trouver toutes les commandes cachées', 'Find every hidden command', 'Encontrar todos los comandos ocultos', 'すべての隠しコマンドを発見', 'Найти все скрытые команды') },
  { id: 'konami', icon: '★', title: L('Old school', 'Old school', 'Old school', 'オールドスクール', 'Олдскул'), desc: L('Trouver le code secret', 'Find the secret code', 'Encontrar el código secreto', '隠しコマンドを見つける', 'Найти секретный код') }
];
