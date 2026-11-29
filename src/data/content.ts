/**
 * All the text / links / skills of the site live here.
 * Edit this file – no need to touch the components.
 */

export const SITE = {
  name: 'Mohadese',
  fullName: 'Mohadese Doosti',
  year: new Date().getFullYear(),
  email: 'hello@example.com', // TODO: your e-mail
  links: {
    github: 'https://github.com/mhidusti',
    linkedin: 'https://www.linkedin.com/in/mohadesedoosty/', // TODO: your LinkedIn URL
    email: 'mailto:mhidustii@gmail.com', // TODO: same e-mail
    /** put your CV at  public/resume.pdf  (or change this path) */
    resume: '/resume.pdf',
  },
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Resume', href: SITE.links.resume, id: 'resume', external: true },
] as const;

/** vertical index on the right side of the hero */
export const INDEX_LINKS = [
  { n: '01', label: 'About', href: '#about' },
  { n: '02', label: 'Projects', href: '#projects' },
  { n: '03', label: 'Skills', href: '#skills' },
  { n: '04', label: 'Contact', href: '#contact' },
] as const;

/* -------------------------------- HERO ------------------------------- */

export const HERO = {
  tag: 'SOFTWARE DEVELOPER / FULL STACK / CREATIVE BUILDER',
  line1: 'Mohadese',
  line2: 'Doosti',
  subtitle: 'Building Ideas Into Digital Experiences',
  description:
    'I’m a Full Stack Developer passionate about building meaningful digital products. I turn ideas into functional, scalable web experiences using Python, Django, React and Next.js — combining thoughtful engineering with clean, modern interfaces.',
  primaryCta: 'Explore My Projects',
  resumeTooltip: 'Download My Resume',
};
/**
 * Purple look of the hero video. The clip keeps all its detail (only the colour changes).
 * grade  = how purple the whole video is   (0 = original colours … 1 = fully purple)
 * lights = strength of the moving violet / pink / blue light patches on top
 */
export const GLOW = {
  colors: ['#7308b1c7', '#000000', '#000000'] as const, // violet · magenta · indigo
  grade: 0.78,
  lights: 0.55,
  follow: 40, // px the light patches follow the mouse
  intensity: 0.65,
center: {
  x: 50,
  y: 50,
},
ringSize: 55,
};

export const STATS = [
  { value: 7, suffix: '+', label: 'Years Experience' },
  { value: 90, suffix: '+', label: 'Projects' },
  { value: 50, suffix: '+', label: 'Happy Clients' },
] as const;

/* ------------------------------ MARQUEE ------------------------------ */

export const MARQUEE_ITEMS = [
  'React',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'HTML',
  'CSS',
  'Python',
  'Django',
  'FastAPI',
  'REST API',
  'PHP',
  'Java',
  'MySQL',
  'Redis',
  'Celery',
  'Docker',
  'Linux',
  'WordPress',
  'Postman',
];

/* ------------------------------ GALLERY ------------------------------ */

/** two rows of screenshots that slide sideways while you scroll (files live in /public) */
export const GALLERY = {
  row1: [
    '/assets/img/project/food.png',
    '/assets/img/project/digi.png',
    '/assets/img/project/cosmetic.png',
    '/assets/img/project/arat.png',
    '/assets/img/project/parto.png',
  ],
  row2: [
    '/assets/img/project/aurel.png',
    '/assets/img/project/nexora.png',
    '/assets/img/project/mw.png',
    '/assets/img/project/arat.png',
    '/assets/img/project/parto.png',
  ],
};

/* ------------------------------- ABOUT ------------------------------- */

export const ABOUT = {
  title: 'About me',
  // TODO: write your own story – this is only a draft
  text: 'I am Mohadese, a full stack developer who enjoys turning ideas into fast, reliable and good looking web products. I work across the whole stack, from React interfaces to Django and FastAPI back-ends, and I care about clean code, solid APIs and details that make a product feel right. Let’s build something great together!',
  cta: 'Contact me',
  portrait: '/portrait.webp',
  /** floating tech icons around the heading (files in /public/assets/img/icons) */
  floaters: [
    { src: '/assets/img/icons/react.svg', alt: 'React', pos: 'left-[3%] top-[6%] md:left-[7%]', size: 'w-14 sm:w-20 md:w-24', x: -60, delay: 0.1 },
    { src: '/assets/img/icons/python-svgrepo-com.svg', alt: 'Python', pos: 'left-[6%] bottom-[10%] md:left-[11%]', size: 'w-12 sm:w-16 md:w-20', x: -60, delay: 0.25 },
    { src: '/assets/img/icons/django.svg', alt: 'Django', pos: 'right-[3%] top-[6%] md:right-[7%]', size: 'w-14 sm:w-20 md:w-24', x: 60, delay: 0.15 },
    { src: '/assets/img/icons/docker.svg', alt: 'Docker', pos: 'right-[6%] bottom-[10%] md:right-[11%]', size: 'w-12 sm:w-16 md:w-20', x: 60, delay: 0.3 },
  ],
};

/* ------------------------------ SERVICES ----------------------------- */

export const SERVICES = [
  {
    name: 'Full-Stack Web Apps',
    description:
      'End-to-end web products built with React, Next.js and Python back-ends, from the first idea to a deployed, production-ready application.',
  },
  {
    name: 'REST APIs & Back-end',
    description:
      'Fast, well-documented APIs with Django and FastAPI, clean database design in MySQL, background jobs with Celery and caching with Redis.',
  },
  {
    name: 'Front-end & UI Development',
    description:
      'Responsive, accessible and polished interfaces with TypeScript, modern CSS and smooth motion that feel great on every screen.',
  },
  {
    name: 'WordPress & Custom Sites',
    description:
      'Custom themes, plugins and content sites that clients can manage easily, with performance and SEO in mind.',
  },
  {
    name: 'DevOps & Deployment',
    description:
      'Dockerized setups, Linux servers and simple deployment pipelines so your project runs reliably and is easy to maintain.',
  },
];

/* ------------------------------ PROJECTS ----------------------------- */

/** the big files in /public/assets/mock-perv are previews that play on hover (compress them before going live) */
export const PROJECTS_SECTION = {
  title: 'Projects',
};

export const PROJECTS = [
  {
    name: 'Iran Market',
    category: 'E-commerce',
    text: 'An online marketplace with product catalogue, filtering, cart and an admin panel to manage orders.',
    tags: ['React', 'Django', 'MySQL'],
    image: '/assets/img/project/irankala.png',
    video: '/assets/mock-perv/iranmarket.mp4',
    href: '#',
  },
  {
    name: 'Cosmetic Store',
    category: 'E-commerce',
    text: 'A clean beauty shop focused on product storytelling, fast browsing and a smooth checkout.',
    tags: ['Next.js', 'REST API', 'Redis'],
    image: '/assets/img/project/cosmetic.png',
    video: '/assets/mock-perv/cosmetic.mp4',
    href: '#',
  },
  {
    name: 'ARAT',
    category: 'Web Platform',
    text: 'A modern web platform with a polished interface and a robust API behind it.',
    tags: ['React', 'FastAPI', 'Docker'],
    image: '/assets/img/project/arat.png',
    video: '/assets/mock-perv/ARAT.mp4',
    href: '#',
  },
  {
    name: 'Food Ordering',
    category: 'Web App',
    text: 'A menu and ordering experience with live cart, categories and a simple management dashboard.',
    tags: ['Next.js', 'Django', 'Celery'],
    image: '/assets/img/project/food.png',
    video: '/assets/mock-perv/food.mp4',
    href: '#',
  },
  {
    name: 'REST API Suite',
    category: 'Back-end',
    text: 'A documented REST API with authentication, background jobs and a Postman collection for the team.',
    tags: ['FastAPI', 'Redis', 'Postman'],
    image: '/assets/img/portfolio/api.png',
    video: '/assets/mock-perv/API.mp4',
    href: '#',
  },
];

/* ------------------------------- SKILLS ------------------------------ */

export const SKILLS_SECTION = {
  eyebrow: 'Skills',
  title: 'Tools I build with',
};

/** icon files that exist in /public/assets/img/icons (skills without one simply show no icon) */
export const SKILL_ICONS: Record<string, string> = {
  React: 'react.svg',
  JavaScript: 'js.svg',
  HTML: 'html.svg',
  CSS: 'css.svg',
  Python: 'python-svgrepo-com.svg',
  Django: 'django.svg',
  FastAPI: 'fastapi.svg',
  'REST API': 'rest-api.svg',
  PHP: 'php.svg',
  MySQL: 'mysql.svg',
  Redis: 'redis.svg',
  Celery: 'celery.svg',
  Docker: 'docker.svg',
  Linux: 'linux.svg',
  WordPress: 'wordpress.svg',
  Postman: 'postman.svg',
};

export const SKILL_GROUPS = [
  {
    title: 'Frontend',
    hint: 'Interfaces that feel fast and polished',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Backend',
    hint: 'Clean, well-tested server-side code',
    items: ['Python', 'Django', 'FastAPI', 'REST API', 'PHP', 'Java'],
  },
  {
    title: 'Data & Infrastructure',
    hint: 'Reliable data and smooth deployments',
    items: ['MySQL', 'Redis', 'Celery', 'Docker', 'Linux'],
  },
  {
    title: 'CMS & Tools',
    hint: 'Everyday tools that speed up delivery',
    items: ['WordPress', 'Postman'],
  },
];

/* ------------------------------ CONTACT ------------------------------ */

export const CONTACT = {
  eyebrow: 'Contact',
  title: 'Let’s build something great together.',
  text: 'Placeholder section – add a short call to action here.',
  cta: 'Say hello',
};
