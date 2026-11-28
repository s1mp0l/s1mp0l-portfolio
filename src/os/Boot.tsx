import { useEffect, useState } from 'react'

const ENTRIES = ['s1mp0l OS 26.10 (GNU/Linux 6.18.0-s1mp0l-generic)', 'Advanced options for s1mp0l OS', 'Memory test (memtest86+x64.efi)', 'UEFI Firmware Settings']

const LOG = [
  '[    0.000000] Linux version 6.18.0-s1mp0l-generic (gcc 15.2.0) #1 SMP PREEMPT_DYNAMIC',
  '[    0.000000] Command line: BOOT_IMAGE=/vmlinuz root=/dev/brain ro quiet splash coffee=on',
  '[    0.004211] x86/fpu: Supporting XSAVE feature 0x001: \'curiosity\'',
  '[    0.112840] Memory: 65536K/65536K available (stack overflow answers excluded)',
  '[    0.331337] ACPI: Ideas table loaded, 34 repositories found',
  'OK  Started Journal Service.',
  'OK  Mounted /home/ilya/projects.',
  'OK  Reached target Local File Systems.',
  'OK  Started Network Manager.',
  'OK  Started WebGL Renderer Daemon.',
  'OK  Started s1mp0l-db storage engine.',
  'OK  Started Docker Application Container Engine.',
  'OK  Started dumbot — AI coding sessions.',
  'OK  Reached target Graphical Interface.',
  'Starting GNOME Display Manager...',
]

export function Boot({ onDone }: { onDone: () => void }) {
  const [stage, setStage] = useState<'grub' | 'log'>('grub')
  const [sel, setSel] = useState(0)
  const [left, setLeft] = useState(3)
  const [lines, setLines] = useState(0)

  // GRUB countdown + keyboard
  useEffect(() => {
    if (stage !== 'grub') return
    const t = setInterval(() => setLeft((l) => (l > 0 ? l - 1 : l)), 1000)
    const key = (e: KeyboardEvent) => {
      clearInterval(t)
      setLeft(-1)
      if (e.key === 'ArrowDown') setSel((s) => Math.min(s + 1, ENTRIES.length - 1))
      else if (e.key === 'ArrowUp') setSel((s) => Math.max(s - 1, 0))
      else if (e.key === 'Enter') setStage('log')
    }
    window.addEventListener('keydown', key)
    return () => { clearInterval(t); window.removeEventListener('keydown', key) }
  }, [stage])

  useEffect(() => { if (left === 0) setStage('log') }, [left])

  // kernel log
  useEffect(() => {
    if (stage !== 'log') return
    if (lines >= LOG.length) { const t = setTimeout(onDone, 500); return () => clearTimeout(t) }
    const t = setTimeout(() => setLines((n) => n + 1), lines < 5 ? 60 : 110)
    return () => clearTimeout(t)
  }, [stage, lines, onDone])

  if (stage === 'grub')
    return (
      <div className="grub" onClick={() => setStage('log')}>
        <div className="grub-title">GNU GRUB  version 2.12</div>
        <div className="grub-box">
          {ENTRIES.map((e, i) => (
            <div key={e} className={i === sel ? 'sel' : ''} onMouseEnter={() => setSel(i)}>
              {i === sel ? '*' : ' '}{e}
            </div>
          ))}
        </div>
        <div className="grub-help">
          Use the ↑ and ↓ keys to select which entry is highlighted.<br />
          Press enter (or click) to boot the selected OS, `e' to edit the commands before booting or `c' for a command-line.
          {left > 0 && <><br />The highlighted entry will be executed automatically in {left}s.</>}
        </div>
      </div>
    )

  return (
    <div className="bootlog" onClick={onDone}>
      {LOG.slice(0, lines).map((l) =>
        l.startsWith('OK') ? (
          <div key={l}>[  <span className="ok">OK</span>  ] {l.slice(4)}</div>
        ) : (
          <div key={l}>{l}</div>
        ),
      )}
      <span className="caret">_</span>
    </div>
  )
}
