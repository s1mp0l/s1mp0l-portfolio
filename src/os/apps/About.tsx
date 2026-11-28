import { projects, GITHUB } from '../../data/projects'

const rows: [string, string][] = [
  ['Device Name', 's1mp0l-os'],
  ['Owner', 'Ilya'],
  ['OS Name', 's1mp0l OS 26.10'],
  ['OS Type', '64-bit'],
  ['GNOME Version', '49 (React edition)'],
  ['Windowing System', 'Wayland (actually a <div>)'],
  ['Processor', 'Brain @ 4.20GHz × too many tabs'],
  ['Memory', '64.0 GiB + ∞ coffee'],
  ['Disk Capacity', `${projects.length} public projects`],
]

export function About() {
  return (
    <div className="about-app">
      <div className="about-logo">
        <div className="avatar">s1</div>
        <h2>s1mp0l OS</h2>
        <p>Developer who builds games, web apps, renderers, databases and AI agents.</p>
      </div>
      <div className="about-list">
        {rows.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}
        <div><span>GitHub</span><b><a href={GITHUB} target="_blank" rel="noreferrer">{GITHUB.replace('https://', '')}</a></b></div>
      </div>
    </div>
  )
}
