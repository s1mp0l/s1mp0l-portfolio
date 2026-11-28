import { getNode } from '../fs'

export function TextEditor({ path = [] }: { path?: string[] }) {
  const n = getNode(path)
  const text = n?.type === 'file' ? n.content : 'File not found.'
  const lines = text.replace(/\n$/, '').split('\n')
  const linkify = (l: string) =>
    l.split(/(https?:\/\/\S+)/).map((part, i) => (/^https?:/.test(part) ? <a key={i} href={part} target="_blank" rel="noreferrer">{part}</a> : part))
  return (
    <div className="editor">
      <div className="gutter">{lines.map((_, i) => <div key={i}>{i + 1}</div>)}</div>
      <div className="code">{lines.map((l, i) => <div key={i} className={l.startsWith('#') ? 'h' : ''}>{linkify(l) }{'​'}</div>)}</div>
    </div>
  )
}
