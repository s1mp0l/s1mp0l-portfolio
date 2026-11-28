export type Category = 'games' | 'web' | 'systems' | 'ai' | 'bots'

export interface Project {
  name: string
  repo: string
  description: string
  tags: string[]
  category: Category
  featured?: boolean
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

// Draft list built from the GitHub profile. Descriptions will be refined
// once each repo is reviewed and cleaned up.
export const projects: Project[] = [
  { name: 'dumbot', repo: 'dumbot-mono', description: 'Self-hosted system that runs AI coding sessions in Docker containers, driven from a web admin or Telegram.', tags: ['TypeScript', 'Docker', 'MCP', 'AI agents'], category: 'ai', featured: true },
  { name: 'Olympus Royale', repo: 'olympus-royale', description: 'Multiplayer battle-royale game prototype.', tags: ['TypeScript', 'Game dev'], category: 'games', featured: true },
  { name: 'WebGL Renderer', repo: 'webgl-renderer', description: 'Hand-written rendering engine on raw WebGL.', tags: ['TypeScript', 'WebGL', 'GLSL'], category: 'games', featured: true },
  { name: 's1mp0l-db', repo: 's1mp0l-db', description: 'A database written from scratch in Go to learn storage engines and DB internals.', tags: ['Go', 'Databases'], category: 'systems', featured: true },
  { name: 'Cube Mind AI', repo: 'cube-mind-ai', description: 'AI agent that plays Minecraft 1.21.1.', tags: ['Java', 'Minecraft', 'AI agents'], category: 'ai', featured: true },
  { name: 'Petscapes', repo: 'petscapes', description: 'Pet game as a Telegram Mini App.', tags: ['Vue', 'Telegram Mini App'], category: 'games', featured: true },
  { name: 'Monkey School (Three.js)', repo: 'monkey-school-three', description: 'Browser 3D game built with Three.js.', tags: ['TypeScript', 'Three.js'], category: 'games' },
  { name: 'Monkey School (Unity)', repo: 'monkey-school-unity', description: 'Unity version of Monkey School.', tags: ['C#', 'Unity'], category: 'games' },
  { name: 'Valhail', repo: 'Valhail-Unity', description: 'Unity game project.', tags: ['C#', 'Unity'], category: 'games' },
  { name: 'Games Factory', repo: 'games-factory', description: 'Sandbox for prototyping and investigating game ideas.', tags: ['TypeScript', 'Prototyping'], category: 'games' },
  { name: 'Durak', repo: 'durak-mono', description: 'Online version of the classic card game Durak.', tags: ['TypeScript', 'Monorepo', 'Realtime'], category: 'games' },
  { name: 'Monkey Doodle ML', repo: 'monkey-doodle-ml', description: 'Small CV model that classifies pixel-grid doodles, including filtering unacceptable ones.', tags: ['Python', 'Computer vision'], category: 'ai' },
  { name: 'Dentiko', repo: 'dentiko-mono', description: 'Product monorepo for a dental clinic platform.', tags: ['TypeScript', 'Monorepo'], category: 'web' },
  { name: 'Booble Meet', repo: 'booble-meet', description: 'Web app for video meetings over WebRTC, with a Node.js notifier backend.', tags: ['TypeScript', 'WebRTC', 'Node.js'], category: 'web' },
  { name: 'Funsclub Analysis', repo: 'funsclub-analysis', description: 'Service that collects football statistics and analyses matches.', tags: ['TypeScript', 'Data'], category: 'web' },
  { name: 'Schools.by', repo: 'schools-by', description: 'Mobile app for schools with a Java backend.', tags: ['TypeScript', 'Mobile', 'Java'], category: 'web' },
  { name: 'Crazy Chess', repo: 'crazychess-nextjs', description: 'Chess with a twist, built on Next.js.', tags: ['TypeScript', 'Next.js'], category: 'games' },
  { name: 'Colorlist', repo: 'colorlist-chrome-extension', description: 'Chrome extension that extracts every color used on a page and lets you edit them.', tags: ['JavaScript', 'Chrome extension'], category: 'bots' },
  { name: 'Crypto Calculator', repo: 'crypto-calculator', description: 'Encryptors and decryptors for classic ciphers.', tags: ['TypeScript', 'Cryptography'], category: 'bots' },
  { name: 'Durak Online Bot', repo: 'durak-online-bot', description: 'Telegram bot for Durak Online.', tags: ['JavaScript', 'Telegram'], category: 'bots' },
  { name: 'Go / C playgrounds', repo: 'go-playground', description: 'Experiments with Go and C, low-level fundamentals.', tags: ['Go', 'C'], category: 'systems' },
]
