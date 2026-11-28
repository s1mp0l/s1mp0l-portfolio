import { createContext, useContext } from 'react'

export type AppId = 'terminal' | 'files' | 'editor' | 'about'

export interface OpenOpts { path?: string[] }

export interface WinState {
  id: number
  app: AppId
  opts: OpenOpts
  x: number
  y: number
  w: number
  h: number
  z: number
  minimized: boolean
  maximized: boolean
}

export interface OS {
  open: (app: AppId, opts?: OpenOpts) => void
  close: (id: number) => void
  reboot: () => void
  powerOff: () => void
}

export const OSContext = createContext<OS>(null!)
export const useOS = () => useContext(OSContext)
