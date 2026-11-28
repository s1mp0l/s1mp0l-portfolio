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
  { id: 'bots', label: 'Tools' },
]

export const projects: Project[] = [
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
  {
    id: 'dumbot', name: 'dumbot', repos: ['dumbot-mono'], category: 'ai', status: 'active', reviewed: true,
    description: 'Self-hosted system that runs Claude Code and Codex coding sessions in Docker containers, driven from a web admin and a Telegram bot.',
    tags: ['TypeScript', 'Docker', 'MCP', 'AI agents', 'Telegram'],
    highlights: 'Sessions can orchestrate other sessions over MCP — this very portfolio and the cleanup of all repos behind it were done that way.',
  },
  {
    id: 'cube-mind-ai', name: 'Cube Mind AI', repos: ['cube-mind-ai'], category: 'ai', status: 'prototype', reviewed: true,
    description: 'Fabric mod for Minecraft 1.21.1 that turns any entity into an LLM-driven agent, running on a local Ollama model with optional voice.',
    tags: ['Java', 'Fabric', 'Minecraft', 'Ollama', 'LLM'],
    highlights: 'Brain/body architecture: the LLM plans, the in-game body executes actions.',
  },
  {
    id: 'webgl-renderer', name: 'WebGL Renderer', repos: ['webgl-renderer'], category: 'games', status: 'prototype', reviewed: true,
    description: 'WebGL2 renderer in TypeScript with light pre-pass deferred lighting, normal mapping, point and directional lights and an OBJ loader.',
    tags: ['TypeScript', 'WebGL2', 'GLSL'],
    highlights: 'Three-pass pipeline written from scratch: z-prepass with normals, light buffer, colour pass.',
  },
  {
    id: 's1mp0l-db', name: 's1mp0l-db', repos: ['s1mp0l-db'], category: 'systems', status: 'prototype', reviewed: true,
    description: 'Database engine written in Go from scratch to learn DB internals. Page storage and disk manager are done; buffer pool, B+ tree, WAL and SQL are on the roadmap.',
    tags: ['Go', 'Databases', 'Storage engines'],
  },
  {
    id: 'crypto-calculator', name: 'Crypto Calculator', repos: ['crypto-calculator'], category: 'bots', reviewed: true,
    description: 'Web app with encoders and decoders for classical ciphers: Caesar, Vigenère, Tarabar, transposition and more.',
    tags: ['TypeScript', 'React', 'Cryptography'],
    demo: 'https://s1mp0l.github.io/crypto-calculator/',
  },
  {
    id: 'colorlist', name: 'Colorlist', repos: ['colorlist-chrome-extension'], category: 'bots', reviewed: true,
    description: 'Chrome MV3 extension that scans a web page and lists all its colors as interactive color pickers.',
    tags: ['JavaScript', 'Chrome extension'],
  },
]

export const repoUrl = (repo: string) => `${GITHUB}/${repo}`
