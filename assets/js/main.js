/* ================= Projects =================
 * To add a project, copy one object below.
 * thumb = light image used in the grid, media = image/GIF shown in the popup.
 */
const PROJECTS = [
  {
    id: 'pediatricians',
    category: 'healthcare',
    title: { it: 'Healthcare: Pediatri liberi professionisti', en: 'Healthcare: Freelance Pediatricians' },
    short: {
      it: 'Medici, ambulatori e pazienti dei pediatri a Milano, con mappa e calendario delle visite.',
      en: 'Doctors, clinics and patients of pediatricians in Milan, with a map and visit calendar.'
    },
    desc: {
      it: 'Dashboard interattiva sui pediatri liberi professionisti del Comune di Milano: numero di medici, ambulatori e pazienti, età media dei pazienti, mappa degli ambulatori sui quartieri della città e calendario della frequenza delle visite (agosto 2024). I filtri permettono di analizzare il singolo medico.',
      en: 'Interactive dashboard on freelance pediatricians in the City of Milan: number of doctors, clinics and patients, average patient age, a map of clinics across the city districts and a calendar of visit frequency (August 2024). Filters let you drill down to a single doctor.'
    },
    tools: ['Power BI', 'Power Query', 'Open Data Milano'],
    thumb: 'assets/images/thumb-pediatricians.webp',
    media: 'assets/images/Freelance_Pediatricians.gif',
    animated: true
  },
  {
    id: 'superstore',
    category: 'business',
    title: { it: 'Super Store: vendite e spedizioni', en: 'Super Store: Sales & Shipping' },
    short: {
      it: 'Report multipagina su mercato, clienti, spedizioni, vendite, profitti e resi.',
      en: 'Multi-page report on market, customers, shipping, sales, profits and returns.'
    },
    desc: {
      it: 'Report navigabile con una home e quattro sezioni: Mercato & Clienti, Spedizioni, Vendite & Profitti, Resi. La pagina Spedizioni confronta i tempi medi di consegna per corriere e per mese, la ripartizione per categoria di prodotto (Office Supplies, Furniture, Technology) e la distribuzione geografica degli ordini.',
      en: 'Navigable report with a home page and four sections: Market & Customers, Shipping, Sales & Profits, Returns. The Shipping page compares average delivery times by carrier and by month, the split by product category (Office Supplies, Furniture, Technology) and the geographic distribution of orders.'
    },
    tools: ['Power BI', 'DAX'],
    thumb: 'assets/images/thumb-superstore.webp',
    media: 'assets/images/dashboard4.gif',
    animated: true
  },
  {
    id: 'survey',
    category: 'business',
    title: { it: 'Data Professional Survey', en: 'Data Professional Survey' },
    short: {
      it: 'Stipendi, soddisfazione e linguaggi preferiti di 504 professionisti dei dati.',
      en: 'Salaries, happiness and favourite languages of 504 data professionals.'
    },
    desc: {
      it: 'Analisi di un sondaggio rivolto a 504 professionisti del mondo dei dati: stipendio medio per ruolo, soddisfazione per equilibrio vita-lavoro e per lo stipendio, difficoltà percepita nell\'entrare nel settore e linguaggio di programmazione preferito (Python in testa).',
      en: 'Analysis of a survey of 504 data professionals: average salary by job title, happiness with work/life balance and salary, perceived difficulty of breaking into data, and favourite programming language (Python first).'
    },
    tools: ['Power BI', 'Power Query'],
    thumb: 'assets/images/thumb-survey.webp',
    media: 'assets/images/dashboard2.gif',
    animated: true
  },
  {
    id: 'ev',
    category: 'mobility',
    title: { it: 'Vendite di veicoli elettrici in India', en: 'Electric Vehicle Sales in India' },
    short: {
      it: '36 milioni di veicoli venduti in 34 stati: trend 2014–2024 e categorie di veicolo.',
      en: '36 million vehicles sold across 34 states: 2014–2024 trend and vehicle categories.'
    },
    desc: {
      it: 'Dashboard sulla mobilità elettrica in India: mappa delle vendite per stato, crescita anno per anno dal 2014 al 2024 (con il boom del 2022–2023) e ripartizione tra due ruote, tre ruote, auto e bus.',
      en: 'Dashboard on electric mobility in India: map of sales by state, year-over-year growth from 2014 to 2024 (with the 2022–2023 boom) and the split between two-wheelers, three-wheelers, cars and buses.'
    },
    tools: ['Power BI', 'Mappe / Maps'],
    thumb: 'assets/images/thumb-ev.webp',
    media: 'assets/images/dashboard6.gif',
    animated: true
  },
  {
    id: 'spotify',
    category: 'entertainment',
    title: { it: 'Spotify: le mie abitudini di ascolto', en: 'Spotify: My Listening Habits' },
    short: {
      it: 'Artisti, brani e orari di ascolto dal 2021 al 2024.',
      en: 'Artists, songs and listening times from 2021 to 2024.'
    },
    desc: {
      it: 'Analisi della cronologia di ascolto Spotify: top 5 artisti per anno, brano più ascoltato, distribuzione degli ascolti nelle ore della giornata e nazionalità degli artisti su mappa.',
      en: 'Analysis of Spotify streaming history: top 5 artists per year, most played song, distribution of listening across the hours of the day and artists\' nationality on a map.'
    },
    tools: ['Power BI', 'JSON'],
    thumb: 'assets/images/thumb-spotify.webp',
    media: 'assets/images/dashboard5.png'
  },
  {
    id: 'festival',
    category: 'entertainment',
    title: { it: 'Festival musicali 2024', en: 'Music Festivals 2024' },
    short: {
      it: '157 festival in 27 paesi: impatto economico e partecipanti attesi.',
      en: '157 festivals in 27 countries: economic impact and expected attendance.'
    },
    desc: {
      it: 'Mappa dei festival musicali del 2024 per paese, classifica dei principali festival (es. Tomorrowland) e relazione tra impatto economico e numero di partecipanti attesi, con linea di tendenza.',
      en: 'Map of 2024 music festivals by country, ranking of the top festivals (e.g. Tomorrowland) and the relationship between economic impact and expected attendance, with a trend line.'
    },
    tools: ['Power BI', 'Mapbox'],
    thumb: 'assets/images/thumb-festival.webp',
    media: 'assets/images/dashboard3.png'
  },
  {
    id: 'kickstarter',
    category: 'business',
    title: { it: 'Progetti Kickstarter', en: 'Kickstarter Projects' },
    short: {
      it: 'Oltre 377.000 campagne di crowdfunding: categorie, finanziamenti e tassi di successo.',
      en: 'Over 377,000 crowdfunding campaigns: categories, funding and success rates.'
    },
    desc: {
      it: 'Kickstarter è una piattaforma di crowdfunding che mette in contatto i creatori con sostenitori di tutto il mondo. La dashboard analizza oltre 377.000 progetti: finanziamento medio raggiunto per categoria e anno, stato dei progetti (riusciti, falliti, in corso), numero di progetti per anno e distribuzione geografica.',
      en: 'Kickstarter is a crowdfunding platform that connects creators with backers worldwide. The dashboard analyses over 377,000 projects: average funding achieved by category and year, project status (successful, failed, live), number of projects per year and geographic distribution.'
    },
    tools: ['Power BI'],
    thumb: 'assets/images/thumb-kickstarter.webp',
    media: 'assets/images/dashboard1.png',
    links: [{ label: 'Dataset Kaggle', url: 'https://www.kaggle.com/datasets/kemical/kickstarter-projects' }]
  }
];

const CATEGORIES = {
  all: { it: 'Tutti', en: 'All' },
  healthcare: { it: 'Sanità', en: 'Healthcare' },
  business: { it: 'Business', en: 'Business' },
  mobility: { it: 'Mobilità', en: 'Mobility' },
  entertainment: { it: 'Intrattenimento', en: 'Entertainment' }
};

/* ================= Translations ================= */
const EN = {
  'nav.about': 'About', 'nav.skills': 'Skills', 'nav.projects': 'Projects', 'nav.journey': 'Journey', 'nav.contact': 'Contact',
  'hero.eyebrow': "Hi, I'm",
  'hero.lead': 'I analyse marketplace and supply data in digital advertising: I define KPIs, dig into complex datasets and turn them into dashboards and actionable insights for business teams.',
  'hero.cta1': 'See my projects', 'hero.cta2': 'Download CV',
  'stats.ogury': 'at Ogury since', 'stats.apps': 'apps and platforms built', 'stats.projects': 'published dashboards', 'stats.certs': 'certifications',
  'about.title': 'About me',
  'about.p1': "I'm a Supply Data Analyst at Ogury, a digital advertising company, where I've worked since 2025: first as an intern, now in the supply team. I analyse supply-side performance, define and track KPIs and find optimisation opportunities using SQL, Python, ClickHouse, AWS Redshift, Omni Analytics and Metabase.",
  'about.p2': "I graduated as a Big Data Specialist from ITS Angelo Rizzoli with 105/110 and I'm studying Statistics and Big Data at Università Mercatorum. I started out with school-to-work placements at SAS Institute and other Milan companies, building my first reports and KPIs.",
  'about.p3': 'Outside work I combine data and Formula 1: I built formula-rossa.it and the Android apps GridUP and Driver Clash, which turn motorsport statistics and history into experiences for fans. Two games are also coming soon to Google Play: Dam after Dam, a logic puzzle, and Campanile, a daily game about Italian towns.',
  'about.loc': 'Guardamiglio (LO) / Milan, Italy',
  'about.edu': 'Statistics and Big Data · Università Mercatorum',
  'about.lang': 'Italian (native), English B2',
  'about.hobby': 'Formula 1, football, running, hiking',
  'skills.title': 'Skills',
  'skills.viz': 'Data & BI', 'skills.vizD': 'Dashboards, KPIs and reports for business teams.',
  'skills.db': 'Databases & Cloud', 'skills.dbD': 'Querying large volumes of relational and NoSQL data.',
  'skills.prog': 'Programming', 'skills.progD': 'Analysis, automation and building apps and websites.',
  'skills.tools': 'Tools', 'skills.toolsD': 'The environment I work with every day.',
  'skills.soft': 'Soft skills', 'skills.softD': 'How I work with people.',
  'skills.s1': 'Teamwork', 'skills.s5': 'Collaboration', 'skills.s2': 'Communication', 'skills.s3': 'Problem solving', 'skills.s4': 'Critical thinking',
  'projects.title': 'Projects', 'projects.dash': 'Dashboards',
  'projects.intro': 'A selection of dashboards built on real datasets. Click a project to see it in action.',
  'apps.title': 'Apps & platforms', 'apps.visit': 'Visit the site',
  'apps.soon': 'Coming soon', 'apps.k4': 'Android game · Creator & Developer', 'apps.k5': 'Android game · Creator & Developer', 'apps.n4': 'Dam after Dam',
  'apps.p4': "A logic puzzle on a hexagonal map. Every level is one night and every move costs hours: think carefully about what to do and in which order, because dawn won't wait.",
  'apps.p5': 'The daily game for anyone who loves Italy, its 7,896 municipalities and their bell towers. You have 6 guesses: type a town and find out how many kilometres away it is, which direction to look and how close you are getting.',
  'apps.d1': 'since 02/2026', 'apps.d2': 'since 08/2026', 'apps.d3': 'since 11/2026',
  'apps.k1': 'Web platform · Creator & Developer', 'apps.k2': 'Android app · Creator & Developer', 'apps.k3': 'Android app · Creator & Developer',
  'apps.p1': 'A Formula 1 platform combining statistics, historical data and in-depth numerical analysis with interactive mini-games for fans.',
  'apps.p2': 'For F1 fans who follow the championship by the numbers: live standings, title-scenario calculations, driver comparisons and the full race-weekend schedule.',
  'apps.p3': 'A card game for racing fans: collect real drivers from motorsport history, build your deck and challenge opponents using their actual statistics.',
  'journey.title': 'Journey', 'journey.work': 'Experience', 'journey.edu': 'Education', 'journey.certs': 'Certifications',
  'journey.ogDate': '01/2025 – present', 'journey.og1Date': '01/2026 – present',
  'journey.og1': 'Analysing and optimising supply performance: defining and monitoring KPIs and generating insights that improve decision-making, uncover optimisation opportunities and increase operational efficiency.',
  'journey.og2': 'Used various analytical tools to interpret complex datasets and improve supply performance, streamlining operations and reducing costs.',
  'journey.og3T': 'Curricular Intern Supply Data Analyst',
  'journey.og3': 'First hands-on experience in the role: supply data analysis and applying my ITS studies in practice.',
  'journey.sas': 'Data Scientist · School-to-work placement',
  'journey.sasD': 'Intensive training on data architecture, business intelligence and data management. Modelling and visualising complex datasets with SAS Visual Analytics.',
  'journey.bid': 'Data Scientist · School-to-work placement',
  'journey.bidD': "Financial and accounting analysis of a branch's operating expenses and revenues; commercial KPIs to spot cost inefficiencies and evaluate sales.",
  'journey.fm': 'Data Scientist · School-to-work placement',
  'journey.fmD': 'Exploratory analysis of AutoCAD course enrolment and usage; reporting on enrolment trends to optimise the training offer.',
  'journey.lowl': 'Event Logistics & Hospitality Staff',
  'journey.lowlD': 'Coordinated event logistics, venue setup and guest/staff operations across several festival editions.',
  'journey.vol': 'Volunteer',
  'journey.merDate': '09/2025 – 03/2028 (expected)',
  'journey.mer': 'B.Sc. in Statistics and Big Data',
  'journey.its': 'Higher Technical Diploma · Big Data Specialist',
  'journey.itsOrg': 'ITS Angelo Rizzoli · Milan · Final grade 105/110 · EQF 5',
  'journey.uni': 'Studies in Security of Computer Systems and Networks',
  'journey.hs': 'Scientific High School Diploma',
  'contact.title': 'Contact',
  'contact.lead': "Have an opportunity, a project, or just want to talk data and Formula 1? Drop me a line, I'd be glad to hear from you.",
  'contact.name': 'Name', 'contact.subject': 'Subject', 'contact.message': 'Message', 'contact.send': 'Send message',
  'contact.hint': 'The message opens in your email app.',
  'footer.top': 'Back to top ↑'
};
const UI = {
  it: { view: 'Vedi progetto', anim: 'Animato', close: 'Chiudi', switchTo: 'EN' },
  en: { view: 'View project', anim: 'Animated', close: 'Close', switchTo: 'IT' }
};

/* ================= App ================= */
const root = document.documentElement;
let lang = root.lang === 'en' ? 'en' : 'it';
let filter = 'all';
const IT = {};
document.querySelectorAll('[data-i18n]').forEach(el => { IT[el.dataset.i18n] = el.textContent; });

function applyLang() {
  root.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    el.textContent = lang === 'en' ? (EN[k] ?? IT[k]) : IT[k];
  });
  document.getElementById('langLabel').textContent = UI[lang].switchTo;
  renderFilters();
  renderProjects();
}

function renderFilters() {
  const used = new Set(PROJECTS.map(p => p.category));
  const box = document.getElementById('filters');
  box.innerHTML = '';
  Object.keys(CATEGORIES).filter(c => c === 'all' || used.has(c)).forEach(c => {
    const b = document.createElement('button');
    b.textContent = CATEGORIES[c][lang];
    b.className = c === filter ? 'active' : '';
    b.onclick = () => { filter = c; renderFilters(); renderProjects(); };
    box.appendChild(b);
  });
}

function renderProjects() {
  const grid = document.getElementById('projectGrid');
  grid.innerHTML = '';
  PROJECTS.forEach(p => {
    const card = document.createElement('button');
    card.className = 'project' + (filter !== 'all' && p.category !== filter ? ' hidden' : '');
    card.innerHTML = `
      <div class="project__img">
        <img src="${p.thumb}" alt="" loading="lazy">
        ${p.animated ? `<span class="project__badge"><i class="fa-solid fa-play"></i> ${UI[lang].anim}</span>` : ''}
      </div>
      <div class="project__body">
        <h3></h3><p></p>
        <div class="tags">${p.tools.map(t => `<span>${t}</span>`).join('')}</div>
      </div>`;
    card.querySelector('h3').textContent = p.title[lang];
    card.querySelector('p').textContent = p.short[lang];
    card.setAttribute('aria-label', `${UI[lang].view}: ${p.title[lang]}`);
    card.onclick = () => openModal(p);
    grid.appendChild(card);
  });
}

const modal = document.getElementById('modal');
function openModal(p) {
  const img = document.getElementById('modalImg');
  img.src = p.thumb; // show light preview instantly, then swap in the full media
  const full = new Image();
  full.onload = () => { if (modal.open) img.src = p.media; };
  full.src = p.media;
  img.alt = p.title[lang];
  document.getElementById('modalTitle').textContent = p.title[lang];
  document.getElementById('modalDesc').textContent = p.desc[lang];
  document.getElementById('modalTags').innerHTML = p.tools.map(t => `<span>${t}</span>`).join('');
  document.getElementById('modalLinks').innerHTML = (p.links || [])
    .map(l => `<a href="${l.url}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${l.label}</a>`).join('');
  document.getElementById('modalClose').setAttribute('aria-label', UI[lang].close);
  modal.showModal();
}
document.getElementById('modalClose').onclick = () => modal.close();
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
modal.addEventListener('close', () => { document.getElementById('modalImg').src = ''; });

// Theme
const themeBtn = document.getElementById('themeToggle');
function syncThemeIcon() {
  themeBtn.innerHTML = root.dataset.theme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}
themeBtn.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', root.dataset.theme);
  syncThemeIcon();
};
syncThemeIcon();

// Language
document.getElementById('langToggle').onclick = () => {
  lang = lang === 'it' ? 'en' : 'it';
  localStorage.setItem('lang', lang);
  applyLang();
};

// Mobile menu
const burger = document.getElementById('burger');
const links = document.getElementById('navLinks');
burger.onclick = () => {
  const open = links.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
  burger.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
};
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
  burger.innerHTML = '<i class="fa-solid fa-bars"></i>';
}));

// Nav border + active section
const nav = document.querySelector('.nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 10), { passive: true });
const navMap = {};
links.querySelectorAll('a').forEach(a => { navMap[a.getAttribute('href').slice(1)] = a; });
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      Object.values(navMap).forEach(a => a.classList.remove('active'));
      navMap[e.target.id]?.classList.add('active');
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('section[id]').forEach(s => sectionObserver.observe(s));

// Reveal on scroll
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// Contact form -> mailto
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `${f.get('message')}\n\n— ${f.get('name')}`;
  location.href = `mailto:jofrancalanci@gmail.com?subject=${encodeURIComponent(f.get('subject'))}&body=${encodeURIComponent(body)}`;
});

document.getElementById('year').textContent = new Date().getFullYear();
applyLang();
