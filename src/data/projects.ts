export type Category = 'games' | 'web' | 'systems' | 'ai' | 'bots'

export interface Project {
  /** Folder name in the virtual FS and argument for `open <id>` */
  id: string
  name: string
  /** GitHub repos of the project (frontend/backend etc. are grouped together) */
  repos: string[]
  description: string
  tags: string[]
  category: Category
  status?: 'active' | 'prototype' | 'archived'
  demo?: string
  highlights?: string
  /** false until the repo has been reviewed and cleaned up */
  reviewed?: boolean
}

export const GITHUB = 'https://github.com/s1mp0l'

export const CONTACTS: { label: string; url: string }[] = [
  { label: 'GitHub', url: GITHUB },
  { label: 'Telegram', url: 'https://t.me/s1mp0l' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/s1mp0l/' },
  { label: 'Codewars', url: 'https://www.codewars.com/users/s1mp0l' },
]

export const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'games', label: 'Games & 3D' },
  { id: 'web', label: 'Web & Apps' },
  { id: 'systems', label: 'Systems' },
  { id: 'ai', label: 'AI / ML' },
  { id: 'bots', label: 'Bots & Tools' },
]

export const projects: Project[] = [
  // ---- reviewed ----
  {
    id: 'olympus-royale', name: 'Olympus Royale', repos: ['olympus-royale'], category: 'games', status: 'prototype', reviewed: true,
    description: 'Browser 1v1 real-time card battler set in Greek mythology — play against a bot or a live opponent, with profile, gold, unlockable cards and a deck editor.',
    tags: ['TypeScript', 'three.js', 'React', 'Fastify', 'WebSocket'],
    demo: 'https://olympus-royale-brown.vercel.app',
    highlights: 'Pure deterministic simulation shared by client, bot and a 20 Hz authoritative server — lockstep netplay where only commands cross the wire.',
  },
  {
    id: 'monkey-school', name: 'Monkey School', repos: ['monkey-school-three', 'monkey-school-unity', 'monkey-doodle-ml'], category: 'games', status: 'prototype', reviewed: true,
    description: 'Physics comedy game about a monkey wrecking a school: a three.js + Rapier web prototype, a Unity 6 version with a living campus, and a custom doodle classifier.',
    tags: ['TypeScript', 'three.js', 'Rapier', 'Unity', 'C#', 'PyTorch', 'ONNX'],
    demo: 'https://monkey-school-three.vercel.app',
    highlights: 'NPCs living on a daily schedule plus an on-device doodle classifier trained in PyTorch and shipped to Unity via ONNX.',
  },
  {
    id: 'games-factory', name: 'Games Factory', repos: ['games-factory'], category: 'games', status: 'active', reviewed: true,
    description: 'Prototyping lab for indie game ideas: a validation pipeline (hypothesis → market check → GDD → prototype → verdict) and five playable prototypes.',
    tags: ['TypeScript', 'three.js', 'Unity', 'Game design'],
    highlights: 'Treats game ideas like product hypotheses — every prototype ends with a written verdict.',
  },

  {
    id: 'petscapes', name: 'Petscapes', repos: ['petscapes'], category: 'games', status: 'prototype', reviewed: true,
    description: 'Telegram Mini App mixing match-3 gameplay with virtual pet care and home decoration.',
    tags: ['TypeScript', 'Vue 3', 'PixiJS', 'three.js', 'Telegram Mini App'],
  },
  {
    id: 'valhail', name: 'Valhail', repos: ['Valhail-Unity'], category: 'games', status: 'prototype', reviewed: true,
    description: 'Unity 6 prototype of a procedural Norse co-op survival action-RPG, built to run on low-spec machines.',
    tags: ['C#', 'Unity 6', 'URP', 'VContainer'],
    highlights: 'Procedural world generation with clean architecture: VContainer DI and ScriptableObject-driven data.',
  },
  {
    id: 'durak', name: 'Durak Online', repos: ['durak-mono', 'durak-online-bot'], category: 'games', status: 'prototype', reviewed: true,
    description: 'Online multiplayer Durak card game as a Telegram Mini App with online lobbies and a companion Telegram bot.',
    tags: ['TypeScript', 'React', 'WebSocket', 'Telegram Mini App', 'Node.js'],
    demo: 'https://durak-mono.vercel.app',
    highlights: 'TypeScript monorepo with a shared game engine used by both the React client and the WebSocket lobby server.',
  },
  {
    id: 'crazychess', name: 'Crazy Chess', repos: ['crazychess-nextjs'], category: 'games', status: 'prototype', reviewed: true,
    description: 'Chess in Next.js with a custom TypeScript engine and switchable 2D drag-and-drop and 3D boards.',
    tags: ['TypeScript', 'Next.js', 'React Three Fiber', 'three.js'],
    highlights: 'Own chess rules engine in TypeScript, rendered either as a 2D board or a 3D scene.',
  },
  {
    id: 'dentiko', name: 'Dentiko', repos: ['dentiko-mono'], category: 'web', status: 'prototype', reviewed: true,
    description: 'Full-stack dental clinic platform: online booking, admin calendar and SMS reminders.',
    tags: ['TypeScript', 'NestJS', 'Next.js', 'Prisma', 'PostgreSQL', 'Refine'],
    highlights: 'Own appointment slot engine behind online booking, in a NestJS + Next.js monorepo.',
  },
  {
    id: 'booble-meet', name: 'Booble Meet', repos: ['booble-meet', 'booble-meet-backend'], category: 'web', status: 'prototype', reviewed: true,
    description: 'WebRTC video meetings with real-time background blur, virtual backgrounds and face masks right in the browser.',
    tags: ['TypeScript', 'React', 'WebRTC', 'TensorFlow.js', 'Socket.IO', 'Node.js'],
    demo: 'https://booble-meet.vercel.app',
    highlights: 'In-browser ML video effects with TensorFlow.js on top of peer-to-peer WebRTC calls.',
  },
  {
    id: 'glorysalesclub', name: 'GlorySalesClub', repos: ['glorysalesclub-storefront', 'poizon-shop-next-admin', 'pozion-shop-next-backend'], category: 'web', reviewed: true,
    description: 'E-commerce for a Belarusian clothing store: Next.js storefront on a headless Medusa backend with an admin dashboard.',
    tags: ['TypeScript', 'Next.js', 'Medusa', 'Tailwind CSS', 'PostgreSQL'],
    demo: 'https://glorysalesclub-storefront.vercel.app',
  },
  {
    id: 'schools-by', name: 'Schools.by', repos: ['schools-by', 'schools-by-backend'], category: 'web', status: 'prototype', reviewed: true,
    description: 'School e-diary mobile app for students, parents and teachers: diary, marks and progress, backed by a REST API.',
    tags: ['React Native', 'Expo', 'Java', 'Spring Boot', 'MySQL'],
  },
  {
    id: 'bsu-library', name: 'BSU Library', repos: ['bsu-library-client', 'bsu-library-server'], category: 'web', status: 'prototype', reviewed: true,
    description: 'Electronic library for a university: catalogue, search, book pages and reviews, with JWT auth and an admin API.',
    tags: ['TypeScript', 'React', 'Express', 'PostgreSQL', 'JWT'],
  },
  {
    id: 'funsclub-analysis', name: 'Funsclub Analysis', repos: ['funsclub-analysis'], category: 'web', status: 'prototype', reviewed: true,
    description: 'Football analytics tool that turns bookmaker odds into expected goals and a Poisson score matrix.',
    tags: ['TypeScript', 'React', 'Statistics'],
    highlights: 'Reverse-engineers match expectations from odds using a Poisson goal model.',
  },
  {
    id: 'typewarrior', name: 'TypeWarrior', repos: ['TypeWarrior'], category: 'web', reviewed: true,
    description: 'Touch-typing trainer with courses, a WPM/accuracy typing test and PvP screens.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    demo: 'https://s1mp0l.github.io/TypeWarrior/pages/index.html',
  },
  // ---- draft (to be reviewed) ----
  { id: 'dumbot', name: 'dumbot', repos: ['dumbot-mono'], category: 'ai', description: 'Self-hosted system that runs AI coding sessions in Docker containers, driven from a web admin or Telegram.', tags: ['TypeScript', 'Docker', 'MCP', 'AI agents'] },
  { id: 'webgl-renderer', name: 'WebGL Renderer', repos: ['webgl-renderer'], category: 'games', description: 'Hand-written rendering engine on raw WebGL.', tags: ['TypeScript', 'WebGL', 'GLSL'] },
  { id: 's1mp0l-db', name: 's1mp0l-db', repos: ['s1mp0l-db'], category: 'systems', description: 'A database written from scratch in Go to learn storage engines and DB internals.', tags: ['Go', 'Databases'] },
  { id: 'cube-mind-ai', name: 'Cube Mind AI', repos: ['cube-mind-ai'], category: 'ai', description: 'AI agent that plays Minecraft 1.21.1.', tags: ['Java', 'Minecraft', 'AI agents'] },
  { id: 'colorlist', name: 'Colorlist', repos: ['colorlist-chrome-extension'], category: 'bots', description: 'Chrome extension that extracts every color used on a page and lets you edit them.', tags: ['JavaScript', 'Chrome extension'] },
  { id: 'crypto-calculator', name: 'Crypto Calculator', repos: ['crypto-calculator'], category: 'bots', description: 'Encryptors and decryptors for classic ciphers.', tags: ['TypeScript', 'Cryptography'] },
]

export const repoUrl = (repo: string) => `${GITHUB}/${repo}`
