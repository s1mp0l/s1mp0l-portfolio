import { useCallback, useState } from 'react'
import { Boot } from './os/Boot'
import { Desktop } from './os/Desktop'

type Stage = 'boot' | 'desktop' | 'off'

export default function App() {
  const [stage, setStage] = useState<Stage>(() => (sessionStorage.getItem('booted') ? 'desktop' : 'boot'))
  const [session, setSession] = useState(0)

  const done = useCallback(() => { sessionStorage.setItem('booted', '1'); setStage('desktop'); setSession((s) => s + 1) }, [])
  const reboot = useCallback(() => setStage('boot'), [])
  const powerOff = useCallback(() => setStage('off'), [])

  if (stage === 'boot') return <Boot onDone={done} />
  if (stage === 'off')
    return (
      <button className="poweroff" onClick={reboot}>
        <span>⏻</span>
        <small>System halted. Click to power on.</small>
      </button>
    )
  return <Desktop key={session} onReboot={reboot} onPowerOff={powerOff} />
}
