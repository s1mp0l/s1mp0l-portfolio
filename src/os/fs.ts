import { categories, projects, CONTACTS, repoUrl, type Project } from '../data/projects'

export type FsNode =
  | { type: 'dir'; children: Record<string, FsNode> }
  | { type: 'file'; content: string }
  | { type: 'link'; url: string }

export const USER = 'ilya'
export const HOST = 's1mp0l-os'
export const HOME = `/home/${USER}`

const about = `# Ilya / s1mp0l

Developer who builds games, web apps, renderers, databases and AI agents —
from raw WebGL and C to Telegram Mini Apps.

I like going deep: writing a database to understand storage engines,
a WebGL renderer to understand the GPU, an agent to play Minecraft.
Then I ship real products — multiplayer games, meeting apps, mini apps,
and the tooling that helps me build them faster.

## Stack
TypeScript · React · Vue · Node.js · Go · C · Java · C# · Python
WebGL · Three.js · Unity · WebRTC · Docker · AI agents / MCP
`

const contacts = CONTACTS.map((c) => `${c.label.padEnd(9)}${c.url}`).join('\n') + `
`

function readme(p: Project) {
  const lines = [`# ${p.name}`, '', p.description, '']
  if (p.highlights) lines.push(`## Highlights`, p.highlights, '')
  lines.push(`Stack: ${p.tags.join(', ')}`)
  if (p.status) lines.push(`Status: ${p.status}`)
  if (p.demo) lines.push(`Demo: ${p.demo}`)
  lines.push('', '## Repositories', ...p.repos.map((r) => `- ${repoUrl(r)}`))
  return lines.join('\n') + '\n'
}

function projectDirs() {
  const out: Record<string, FsNode> = {}
  for (const c of categories) {
    if (c.id === 'all') continue
    const children: Record<string, FsNode> = {}
    for (const p of projects.filter((p) => p.category === c.id)) {
      const files: Record<string, FsNode> = { 'README.md': { type: 'file', content: readme(p) } }
      if (p.demo) files['demo.url'] = { type: 'link', url: p.demo }
      for (const r of p.repos) files[`${r}.url`] = { type: 'link', url: repoUrl(r) }
      children[p.id] = { type: 'dir', children: files }
    }
    out[c.id] = { type: 'dir', children }
  }
  return out
}

export const home: FsNode = {
  type: 'dir',
  children: {
    'about.md': { type: 'file', content: about },
    'contacts.txt': { type: 'file', content: contacts },
    projects: { type: 'dir', children: projectDirs() },
    '.secret': { type: 'file', content: 'There is no secret. Only `sudo make me-a-sandwich`.\n' },
  },
}

/** Resolve a path (absolute, ~-relative or relative to cwd) into home-relative segments. */
export function resolve(cwd: string[], path = ''): string[] | null {
  let segs: string[]
  if (path === '' || path === '~') return []
  if (path.startsWith('~/')) segs = path.slice(2).split('/')
  else if (path.startsWith(HOME)) segs = path.slice(HOME.length).split('/')
  else if (path.startsWith('/')) return null
  else segs = [...cwd, ...path.split('/')]
  const out: string[] = []
  for (const s of segs) {
    if (!s || s === '.') continue
    if (s === '..') { if (out.length) out.pop(); continue }
    out.push(s)
  }
  return out
}

export function getNode(segs: string[]): FsNode | null {
  let n: FsNode = home
  for (const s of segs) {
    if (n.type !== 'dir' || !n.children[s]) return null
    n = n.children[s]
  }
  return n
}

export function pretty(segs: string[]) {
  return segs.length ? `~/${segs.join('/')}` : '~'
}
