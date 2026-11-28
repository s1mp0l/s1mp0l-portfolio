import { useState } from 'react'
import { useOS } from '../context'
import { getNode, pretty } from '../fs'
import { FileIcon, FolderIcon, LinkIcon } from '../icons'
import { categories } from '../../data/projects'

const label = (seg: string) => categories.find((c) => c.id === seg)?.label ?? seg

export function Files({ initial = [] }: { initial?: string[] }) {
  const os = useOS()
  const [path, setPath] = useState(initial)
  const [back, setBack] = useState<string[][]>([])
  const [sel, setSel] = useState<string | null>(null)
  const node = getNode(path)
  const entries = node?.type === 'dir' ? Object.entries(node.children).filter(([k]) => !k.startsWith('.')) : []

  const go = (p: string[]) => { setBack((b) => [...b, path]); setPath(p); setSel(null) }
  const openEntry = (name: string) => {
    const n = node?.type === 'dir' ? node.children[name] : null
    if (!n) return
    if (n.type === 'dir') go([...path, name])
    else if (n.type === 'file') os.open('editor', { path: [...path, name] })
    else window.open(n.url, '_blank')
  }

  const places: [string, string[]][] = [['Home', []], ['Projects', ['projects']], ...categories.filter((c) => c.id !== 'all').map((c) => [c.label, ['projects', c.id]] as [string, string[]])]

  return (
    <div className="files">
      <aside>
        {places.map(([n, p]) => (
          <button key={n} className={pretty(p) === pretty(path) ? 'on' : ''} onClick={() => go(p)}>
            <span className="si"><FolderIcon color={n === 'Home' ? '#888' : '#e95420'} /></span>{n}
          </button>
        ))}
      </aside>
      <section>
        <div className="crumbs">
          <button disabled={!back.length} onClick={() => { setPath(back[back.length - 1]); setBack((b) => b.slice(0, -1)) }}>‹</button>
          <button disabled={!path.length} onClick={() => go(path.slice(0, -1))}>↑</button>
          <div className="crumb-path">
            <span onClick={() => go([])}>⌂ Home</span>
            {path.map((s, i) => <span key={i} onClick={() => go(path.slice(0, i + 1))}>{label(s)}</span>)}
          </div>
        </div>
        <div className="fgrid" onClick={() => setSel(null)}>
          {entries.map(([name, n]) => (
            <button
              key={name}
              className={`fitem ${sel === name ? 'on' : ''}`}
              onClick={(e) => { e.stopPropagation(); setSel(name) }}
              onDoubleClick={() => openEntry(name)}
              onKeyDown={(e) => e.key === 'Enter' && openEntry(name)}
            >
              <span className="fi">{n.type === 'dir' ? <FolderIcon /> : n.type === 'link' ? <LinkIcon /> : <FileIcon ext={name.split('.').pop()} />}</span>
              <span className="fn">{label(name)}</span>
            </button>
          ))}
          {!entries.length && <div className="empty">Folder is empty</div>}
        </div>
        <div className="fstatus">{sel ? `“${sel}” selected — double-click to open` : `${entries.length} items`}</div>
      </section>
    </div>
  )
}
