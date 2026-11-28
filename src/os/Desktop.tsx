import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { OSContext, type AppId, type OpenOpts, type OS, type WinState } from './context'
import { Window } from './Window'
import { appMeta, FileIcon, FolderIcon, GridIcon } from './icons'
import { Terminal } from './apps/Terminal'
import { Files } from './apps/Files'
import { TextEditor } from './apps/TextEditor'
import { About } from './apps/About'
import { pretty } from './fs'

const DOCK: AppId[] = ['terminal', 'files', 'editor', 'about']
const SIZES: Record<AppId, [number, number]> = { terminal: [760, 480], files: [820, 520], editor: [640, 480], about: [560, 560] }

let nextId = 1
let topZ = 10

function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t) }, [])
  return <>{now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}  {now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</>
}

export function Desktop({ onReboot, onPowerOff }: { onReboot: () => void; onPowerOff: () => void }) {
  const [wins, setWins] = useState<WinState[]>([])
  const [focus, setFocus] = useState<number | null>(null)
  const [grid, setGrid] = useState(false)
  const [menu, setMenu] = useState(false)
  const mobile = typeof window !== 'undefined' && window.innerWidth < 760

  const raise = useCallback((id: number) => {
    setFocus(id)
    setWins((ws) => ws.map((w) => (w.id === id ? { ...w, z: ++topZ, minimized: false } : w)))
  }, [])

  const open = useCallback((app: AppId, opts: OpenOpts = {}) => {
    setGrid(false)
    const [w, h] = SIZES[app]
    const vw = window.innerWidth, vh = window.innerHeight
    setWins((ws) => {
      const n = ws.length
      const win: WinState = {
        id: nextId++, app, opts, z: ++topZ, minimized: false, maximized: vw < 760,
        w: Math.min(w, vw - 100), h: Math.min(h, vh - 80),
        x: Math.max(80, (vw - w) / 2 + 36 + n * 28), y: Math.max(40, (vh - h) / 2 + n * 28),
      }
      setFocus(win.id)
      return [...ws, win]
    })
  }, [])

  const close = useCallback((id: number) => setWins((ws) => ws.filter((w) => w.id !== id)), [])
  const patch = (id: number, p: Partial<WinState>) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, ...p } : w)))

  const os: OS = useMemo(() => ({ open, close, reboot: onReboot, powerOff: onPowerOff }), [open, close, onReboot, onPowerOff])

  // Open a terminal on first login
  const greeted = useRef(false)
  useEffect(() => { if (!greeted.current) { greeted.current = true; open('terminal') } }, [open])

  const dockClick = (app: AppId) => {
    const mine = wins.filter((w) => w.app === app)
    if (!mine.length) return open(app, app === 'editor' ? { path: ['about.md'] } : {})
    const top = mine.reduce((a, b) => (a.z > b.z ? a : b))
    if (focus === top.id && !top.minimized) patch(top.id, { minimized: true })
    else raise(top.id)
  }

  const title = (w: WinState) => {
    if (w.app === 'files') return pretty(w.opts.path ?? [])
    if (w.app === 'editor') return `${w.opts.path?.at(-1) ?? 'Untitled'} — Text Editor`
    if (w.app === 'terminal') return `ilya@s1mp0l-os: ~`
    return 'Settings — About'
  }

  const content = (w: WinState) => {
    switch (w.app) {
      case 'terminal': return <Terminal winId={w.id} />
      case 'files': return <Files initial={w.opts.path} />
      case 'editor': return <TextEditor path={w.opts.path} />
      case 'about': return <About />
    }
  }

  const focusedApp = wins.find((w) => w.id === focus && !w.minimized)?.app

  return (
    <OSContext.Provider value={os}>
      <div className="desktop" onPointerDown={() => setMenu(false)}>
        <header className="topbar">
          <button className={`activities ${grid ? 'on' : ''}`} onClick={() => setGrid((g) => !g)}>
            <span className="ws-dots"><i className="active" /><i /><i /></span>
          </button>
          <span className="app-name">{focusedApp ? appMeta[focusedApp].name : 'Desktop'}</span>
          <div className="clock"><Clock /></div>
          <button className="tray" onPointerDown={(e) => e.stopPropagation()} onClick={() => setMenu((m) => !m)}>
            <svg viewBox="0 0 16 16"><path d="M1 6a10 10 0 0 1 14 0M3.5 8.5a6.5 6.5 0 0 1 9 0M6 11a3 3 0 0 1 4 0" /><circle cx="8" cy="13.3" r="1" /></svg>
            <svg viewBox="0 0 16 16"><path d="M2 6h3l4-3v10l-4-3H2zM11 5.5a3.5 3.5 0 0 1 0 5M12.5 3.5a6 6 0 0 1 0 9" /></svg>
            <svg viewBox="0 0 16 16"><rect x="1.5" y="4.5" width="12" height="7" rx="1.5" /><path d="M14.5 7v2" /><rect x="3" y="6" width="7" height="4" className="fill" /></svg>
            <svg viewBox="0 0 16 16"><path d="M8 1.5v6M4.5 3.8a5.5 5.5 0 1 0 7 0" /></svg>
          </button>
          <AnimatePresence>
            {menu && (
              <motion.div className="quick" onPointerDown={(e) => e.stopPropagation()} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <div className="qtiles">
                  <span className="qt on">Wired</span><span className="qt on">Coffee</span><span className="qt">Dark Style</span><span className="qt on">Focus mode</span>
                </div>
                <button onClick={() => { setMenu(false); open('about') }}>⚙  Settings</button>
                <button onClick={onReboot}>↻  Restart…</button>
                <button onClick={onPowerOff}>⏻  Power Off…</button>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <nav className="dock">
          {DOCK.map((app) => {
            const { name, Icon } = appMeta[app]
            const running = wins.some((w) => w.app === app)
            return (
              <button key={app} className={`dock-item ${focusedApp === app ? 'focused' : ''}`} onClick={() => dockClick(app)} aria-label={name}>
                <Icon />
                {running && <i className="run" />}
                <span className="tip">{name}</span>
              </button>
            )
          })}
          <button className="dock-item grid-btn" onClick={() => setGrid((g) => !g)} aria-label="Show Apps">
            <GridIcon /><span className="tip">Show Apps</span>
          </button>
        </nav>

        <div className="desk-icons">
          <button onDoubleClick={() => open('files')} onClick={() => mobile && open('files')}><FolderIcon color="#888" /><span>Home</span></button>
          <button onDoubleClick={() => open('files', { path: ['projects'] })} onClick={() => mobile && open('files', { path: ['projects'] })}><FolderIcon /><span>projects</span></button>
          <button onDoubleClick={() => open('editor', { path: ['about.md'] })} onClick={() => mobile && open('editor', { path: ['about.md'] })}><FileIcon ext="md" /><span>about.md</span></button>
        </div>

        <AnimatePresence>
          {wins.map((w) => (
            <Window
              key={w.id}
              win={w}
              title={title(w)}
              focused={focus === w.id}
              onFocus={() => focus !== w.id && raise(w.id)}
              onClose={() => close(w.id)}
              onMinimize={() => patch(w.id, { minimized: true })}
              onToggleMax={() => patch(w.id, { maximized: !w.maximized })}
              onMove={(x, y) => patch(w.id, { x, y })}
              onResize={(width, height) => patch(w.id, { w: width, h: height })}
            >
              {content(w)}
            </Window>
          ))}
        </AnimatePresence>

        <AnimatePresence>
          {grid && (
            <motion.div className="appgrid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setGrid(false)}>
              <motion.div className="appgrid-inner" initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}>
                {DOCK.map((app) => {
                  const { name, Icon } = appMeta[app]
                  return (
                    <button key={app} onClick={(e) => { e.stopPropagation(); open(app, app === 'editor' ? { path: ['about.md'] } : {}) }}>
                      <Icon /><span>{name}</span>
                    </button>
                  )
                })}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </OSContext.Provider>
  )
}
