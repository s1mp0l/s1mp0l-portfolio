import type { AppId } from './context'

export function TerminalIcon() {
  return (
    <svg viewBox="0 0 64 64">
      <rect x="4" y="8" width="56" height="48" rx="8" fill="#2b2b2b" />
      <rect x="4" y="8" width="56" height="10" rx="8" fill="#3c3c3c" />
      <path d="M14 28l8 6-8 6" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M27 42h14" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  )
}

export function FolderIcon({ color = '#e95420' }: { color?: string }) {
  return (
    <svg viewBox="0 0 64 64">
      <path d="M6 14a4 4 0 0 1 4-4h14l6 6h24a4 4 0 0 1 4 4v4H6z" fill={color} style={{ filter: 'brightness(.8)' }} />
      <rect x="6" y="20" width="52" height="36" rx="4" fill={color} />
      <rect x="6" y="20" width="52" height="4" fill="#fff" opacity=".15" />
    </svg>
  )
}

export function FileIcon({ ext = '' }: { ext?: string }) {
  return (
    <svg viewBox="0 0 64 64">
      <path d="M14 4h26l12 12v44H14z" fill="#f4f4f4" />
      <path d="M40 4v12h12" fill="#ccc" />
      {[26, 32, 38, 44].map((y) => <rect key={y} x="20" y={y} width={y === 44 ? 14 : 24} height="2.5" rx="1" fill="#aaa" />)}
      {ext && <text x="33" y="20" fontSize="8" textAnchor="middle" fill="#e95420" fontFamily="Ubuntu Mono">{ext}</text>}
    </svg>
  )
}

export function LinkIcon() {
  return (
    <svg viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="26" fill="#3584e4" />
      <path d="M6 32h52M32 6c-10 12-10 40 0 52M32 6c10 12 10 40 0 52" stroke="#fff" strokeWidth="2.5" fill="none" opacity=".85" />
    </svg>
  )
}

export function EditorIcon() {
  return (
    <svg viewBox="0 0 64 64">
      <rect x="10" y="6" width="44" height="52" rx="5" fill="#f6f5f4" />
      {[16, 23, 30, 37].map((y) => <rect key={y} x="17" y={y} width={y === 37 ? 18 : 30} height="3" rx="1.5" fill="#9a9996" />)}
      <path d="M36 50l16-16 5 5-16 16h-5z" fill="#e95420" />
    </svg>
  )
}

export function SettingsIcon() {
  return (
    <svg viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="27" fill="#5e5c64" />
      <g transform="translate(32 32)" fill="#deddda">
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x="-4" y="-21" width="8" height="10" rx="2" transform={`rotate(${i * 45})`} />)}
        <circle r="14" />
      </g>
      <circle cx="32" cy="32" r="6" fill="#5e5c64" />
    </svg>
  )
}

export function GridIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      {[5, 12, 19].flatMap((x) => [5, 12, 19].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="2" />))}
    </svg>
  )
}

export const appMeta: Record<AppId, { name: string; Icon: () => React.JSX.Element }> = {
  terminal: { name: 'Terminal', Icon: TerminalIcon },
  files: { name: 'Files', Icon: () => <FolderIcon /> },
  editor: { name: 'Text Editor', Icon: EditorIcon },
  about: { name: 'Settings', Icon: SettingsIcon },
}
