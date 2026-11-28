import { projects, CONTACTS } from '../../data/projects'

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
        {CONTACTS.map((c) => <div key={c.label}><span>{c.label}</span><b><a href={c.url} target="_blank" rel="noreferrer">{c.url.replace(/^https:\/\/(www\.)?/, '')}</a></b></div>)}
      </div>
    </div>
  )
}
