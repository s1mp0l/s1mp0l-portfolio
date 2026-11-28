import { useRef, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import type { WinState } from './context'

interface Props {
  win: WinState
  title: string
  focused: boolean
  children: ReactNode
  onFocus: () => void
  onClose: () => void
  onMinimize: () => void
  onToggleMax: () => void
  onMove: (x: number, y: number) => void
  onResize: (w: number, h: number) => void
}

/** GNOME/Yaru-style window: header bar with title, min/max/close on the right. */
export function Window({ win, title, focused, children, onFocus, onClose, onMinimize, onToggleMax, onMove, onResize }: Props) {
  const drag = useRef<{ dx: number; dy: number } | null>(null)
  const size = useRef<{ x: number; y: number; w: number; h: number } | null>(null)

  const startDrag = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button') || win.maximized) return
    drag.current = { dx: e.clientX - win.x, dy: e.clientY - win.y }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  const doDrag = (e: React.PointerEvent) => {
    if (!drag.current) return
    onMove(e.clientX - drag.current.dx, Math.max(32, e.clientY - drag.current.dy))
  }
  const startResize = (e: React.PointerEvent) => {
    e.stopPropagation()
    size.current = { x: e.clientX, y: e.clientY, w: win.w, h: win.h }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  const doResize = (e: React.PointerEvent) => {
    const s = size.current
    if (!s) return
    onResize(Math.max(320, s.w + e.clientX - s.x), Math.max(200, s.h + e.clientY - s.y))
  }

  const style = win.maximized
    ? { left: 72, top: 32, width: 'calc(100vw - 72px)', height: 'calc(100vh - 32px)', zIndex: win.z }
    : { left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z }

  return (
    <motion.div
      className={`window ${focused ? 'focused' : ''} ${win.maximized ? 'max' : ''}`}
      style={{ ...style, display: win.minimized ? 'none' : undefined }}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.16 }}
      onPointerDown={onFocus}
    >
      <div
        className="headerbar"
        onPointerDown={startDrag}
        onPointerMove={doDrag}
        onPointerUp={() => (drag.current = null)}
        onDoubleClick={onToggleMax}
      >
        <span className="wtitle">{title}</span>
        <div className="wbtns">
          <button aria-label="Minimize" onClick={onMinimize}><svg viewBox="0 0 16 16"><path d="M4 8.5h8" /></svg></button>
          <button aria-label="Maximize" onClick={onToggleMax}><svg viewBox="0 0 16 16"><rect x="4.5" y="4.5" width="7" height="7" rx="1" /></svg></button>
          <button aria-label="Close" className="close" onClick={onClose}><svg viewBox="0 0 16 16"><path d="M5 5l6 6M11 5l-6 6" /></svg></button>
        </div>
      </div>
      <div className="wbody">{children}</div>
      {!win.maximized && (
        <div className="resize" onPointerDown={startResize} onPointerMove={doResize} onPointerUp={() => (size.current = null)} />
      )}
    </motion.div>
  )
}
