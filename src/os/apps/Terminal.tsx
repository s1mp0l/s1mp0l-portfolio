import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useOS } from '../context'
import { getNode, pretty, resolve, HOST, USER, HOME } from '../fs'
import { projects, CONTACTS, repoUrl } from '../../data/projects'

type Line = { id: number; node: ReactNode }

const TUX = String.raw`
        .--.
       |o_o |
       |:_/ |
      //   \ \
     (|     | )
    /'\_   _/'\
    \___)=(___/`

const COMMANDS = ['help', 'contacts', 'neofetch', 'ls', 'cd', 'cat', 'pwd', 'whoami', 'uname', 'open', 'projects', 'date', 'echo', 'clear', 'history', 'sudo', 'apt', 'exit', 'xdg-open', 'nautilus', 'gnome-text-editor', 'cowsay']

let uid = 0

export function Terminal({ winId }: { winId: number }) {
  const os = useOS()
  const [cwd, setCwd] = useState<string[]>([])
  const [lines, setLines] = useState<Line[]>([])
  const [input, setInput] = useState('')
  const [hist, setHist] = useState<string[]>([])
  const [hi, setHi] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const booted = useRef(false)

  const print = (...nodes: ReactNode[]) => setLines((l) => [...l, ...nodes.map((node) => ({ id: uid++, node }))])

  useEffect(() => {
    if (booted.current) return
    booted.current = true
    print(<span className="dim">Welcome to s1mp0l OS 26.10 (GNU/Linux 6.18.0-s1mp0l-generic x86_64)</span>, <span className="dim">Type <b className="g">help</b> to see what this machine can do.</span>, ' ')
    run('neofetch', [])
  }, [])

  useEffect(() => { bodyRef.current?.scrollTo(0, bodyRef.current.scrollHeight) }, [lines])

  const prompt = (dir: string[]) => (
    <><b className="g">{USER}@{HOST}</b>:<b className="b">{pretty(dir)}</b>$ </>
  )

  function run(raw: string, dir: string[]) {
    const [cmd, ...args] = raw.trim().split(/\s+/)
    const arg = args.join(' ')
    switch (cmd) {
      case '':
        return
      case 'help':
        return print(
          <pre>{`Available commands:
  neofetch           system info
  ls [path]          list directory        cd <path>     change directory
  cat <file>         print file            pwd           print working dir
  projects           list all projects     open <id>     open demo / GitHub
  contacts           how to reach me
  nautilus [path]    open Files            gnome-text-editor <file>
  whoami, uname -a, date, echo, history, clear, exit
Try also: sudo, apt install, cowsay`}</pre>,
        )
      case 'neofetch': {
        const info: [string, string][] = [
          ['OS', 's1mp0l OS 26.10 x86_64'],
          ['Host', 'Portfolio Workstation'],
          ['Kernel', '6.18.0-s1mp0l-generic'],
          ['Uptime', `${new Date().getFullYear() - 2017} years of coding`],
          ['Packages', `${projects.length} (github)`],
          ['Shell', 'bash 5.2.37'],
          ['DE', 'GNOME 49 (React edition)'],
          ['Terminal', 'gnome-terminal'],
          ['CPU', 'Brain @ 4.20GHz × too many tabs'],
          ['GPU', 'hand-written WebGL renderer'],
          ['Memory', '∞ coffee / 64GiB'],
          ['Langs', 'TS Go C Java C# Python'],
        ]
        return print(
          <div className="neofetch">
            <pre className="o">{TUX}</pre>
            <div>
              <div><b className="o">{USER}</b>@<b className="o">{HOST}</b></div>
              <div>-----------------</div>
              {info.map(([k, v]) => <div key={k}><b className="o">{k}</b>: {v}</div>)}
              <div className="palette">{['#2e3436', '#cc0000', '#4e9a06', '#c4a000', '#3465a4', '#75507b', '#06989a', '#d3d7cf'].map((c) => <span key={c} style={{ background: c }} />)}</div>
            </div>
          </div>,
        )
      }
      case 'ls': {
        const p = resolve(dir, args.find((a) => !a.startsWith('-')) ?? '')
        const n = p && getNode(p)
        if (!n) return print(`ls: cannot access '${arg}': No such file or directory`)
        if (n.type !== 'dir') return print(arg)
        const all = args.some((a) => a.startsWith('-') && a.includes('a'))
        const names = Object.keys(n.children).filter((k) => all || !k.startsWith('.'))
        return print(
          <div className="ls">
            {names.map((k) => {
              const c = n.children[k]
              return <span key={k} className={c.type === 'dir' ? 'b bold' : c.type === 'link' ? 'c' : ''}>{k}</span>
            })}
          </div>,
        )
      }
      case 'cd': {
        const p = resolve(dir, arg)
        const n = p && getNode(p)
        if (!n) return print(`bash: cd: ${arg}: No such file or directory`)
        if (n.type !== 'dir') return print(`bash: cd: ${arg}: Not a directory`)
        return setCwd(p)
      }
      case 'pwd':
        return print(HOME + (dir.length ? '/' + dir.join('/') : ''))
      case 'cat': {
        if (!arg) return print('cat: missing operand')
        const p = resolve(dir, arg)
        const n = p && getNode(p)
        if (!n) return print(`cat: ${arg}: No such file or directory`)
        if (n.type === 'dir') return print(`cat: ${arg}: Is a directory`)
        if (n.type === 'link') return print(`[InternetShortcut]\nURL=${n.url}`)
        return print(<pre>{n.content}</pre>)
      }
      case 'projects':
        return print(
          <pre>{projects.map((p) => `${p.id.padEnd(20)} ${p.demo ? "▶" : " "} ${p.name}`).join("\n")}</pre>,
          <span className="dim">open &lt;id&gt; — ▶ opens live demo, otherwise GitHub. More in ~/projects</span>,
        )
      case 'open':
      case 'xdg-open': {
        const p = projects.find((p) => p.id === arg.toLowerCase() || p.repos.some((r) => r.toLowerCase() === arg.toLowerCase()))
        if (p) { const url = p.demo ?? repoUrl(p.repos[0]); window.open(url, "_blank"); return print(`Opening ${url} ...`) }
        const path = resolve(dir, arg)
        const n = path && getNode(path)
        if (n?.type === 'dir') return os.open('files', { path: path! })
        if (n?.type === 'file') return os.open('editor', { path: path! })
        if (n?.type === 'link') { window.open(n.url, '_blank'); return }
        return print(`${cmd}: ${arg || '<id>'}: not found. Try \`projects\`.`)
      }
      case 'nautilus': {
        const p = resolve(dir, arg)
        return p && getNode(p)?.type === 'dir' ? os.open('files', { path: p }) : print(`nautilus: ${arg}: not a directory`)
      }
      case 'gnome-text-editor': {
        const p = resolve(dir, arg)
        return p && getNode(p)?.type === 'file' ? os.open('editor', { path: p }) : print(`gnome-text-editor: ${arg}: no such file`)
      }
      case 'contacts':
        return print(<div>{CONTACTS.map((c) => <div key={c.label}><b className="o">{c.label.padEnd(10)}</b><a href={c.url} target="_blank" rel="noreferrer">{c.url}</a></div>)}</div>)
      case 'whoami':
        return print(USER)
      case 'uname':
        return print(args.includes('-a') ? `Linux ${HOST} 6.18.0-s1mp0l-generic #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux` : 'Linux')
      case 'date':
        return print(new Date().toString())
      case 'echo':
        return print(arg.replace(/\$USER/g, USER).replace(/\$HOME/g, HOME))
      case 'history':
        return print(<pre>{hist.map((h, i) => `${String(i + 1).padStart(5)}  ${h}`).join('\n')}</pre>)
      case 'clear':
        return setLines([])
      case 'exit':
        return os.close(winId)
      case 'sudo':
        if (args.join(' ').startsWith('rm -rf /')) return print(<span className="r">Nice try. This portfolio is mounted read-only. 🐧</span>)
        if (arg === 'make me a sandwich' || arg === 'make me-a-sandwich') return print('Okay.')
        return print(`[sudo] password for ${USER}: `, `${USER} is not in the sudoers file.  This incident will be reported.`)
      case 'rm':
        return print(`rm: cannot remove '${arg}': Read-only file system`)
      case 'apt':
      case 'apt-get':
        if (args[0] === 'install' && args[1]) return print(`E: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)`, `E: Are you root?`)
        return print('apt 3.0.0 (amd64) — "This APT has Super Cow Powers."')
      case 'vim':
      case 'vi':
      case 'nano':
      case 'emacs':
        return print(`${cmd}: real devs use gnome-text-editor here 😉`)
      case 'cowsay': {
        const t = arg || 'Moo! Hire Ilya.'
        return print(<pre>{` ${'_'.repeat(t.length + 2)}\n< ${t} >\n ${'-'.repeat(t.length + 2)}\n        \\   ^__^\n         \\  (oo)\\_______\n            (__)\\       )\\/\\\n                ||----w |\n                ||     ||`}</pre>)
      }
      default:
        return print(`${cmd}: command not found`)
    }
  }

  const submit = () => {
    const dir = cwd
    print(<span>{prompt(dir)}{input}</span>)
    if (input.trim()) setHist((h) => [...h, input])
    setHi(-1)
    run(input, dir)
    setInput('')
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') submit()
    else if (e.key === 'ArrowUp' && hist.length) {
      e.preventDefault()
      const i = hi < 0 ? hist.length - 1 : Math.max(0, hi - 1)
      setHi(i); setInput(hist[i])
    } else if (e.key === 'ArrowDown' && hi >= 0) {
      e.preventDefault()
      const i = hi + 1
      if (i >= hist.length) { setHi(-1); setInput('') } else { setHi(i); setInput(hist[i]) }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      complete()
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault(); setLines([])
    } else if (e.key === 'c' && e.ctrlKey) {
      print(<span>{prompt(cwd)}{input}^C</span>); setInput('')
    }
  }

  const complete = () => {
    const parts = input.split(' ')
    const last = parts[parts.length - 1]
    let options: string[]
    if (parts.length === 1) options = COMMANDS.filter((c) => c.startsWith(last))
    else if (parts[0] === 'open') options = projects.map((p) => p.id).filter((r) => r.startsWith(last))
    else {
      const slash = last.lastIndexOf('/')
      const base = slash >= 0 ? last.slice(0, slash + 1) : ''
      const p = resolve(cwd, base)
      const n = p && getNode(p)
      if (!n || n.type !== 'dir') return
      options = Object.entries(n.children)
        .filter(([k]) => k.startsWith(last.slice(base.length)))
        .map(([k, v]) => base + k + (v.type === 'dir' ? '/' : ''))
    }
    if (options.length === 1) { parts[parts.length - 1] = options[0] + (options[0].endsWith('/') ? '' : ' '); setInput(parts.join(' ')) }
    else if (options.length > 1) print(<span>{prompt(cwd)}{input}</span>, <div className="ls">{options.map((o) => <span key={o}>{o}</span>)}</div>)
  }

  return (
    <div className="terminal" ref={bodyRef} onClick={() => inputRef.current?.focus()}>
      {lines.map((l) => <div key={l.id}>{l.node}</div>)}
      <div className="tline">
        {prompt(cwd)}
        <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={onKey} autoFocus spellCheck={false} autoComplete="off" aria-label="terminal input" />
      </div>
    </div>
  )
}
