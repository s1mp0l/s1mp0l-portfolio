import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ParticleField } from './components/ParticleField'
import { ScrambleText } from './components/ScrambleText'
import { TiltCard } from './components/TiltCard'
import { CursorGlow } from './components/CursorGlow'
import { categories, projects, GITHUB, type Category } from './data/projects'

const stack = ['TypeScript', 'React', 'Vue', 'Node.js', 'Go', 'C', 'Java', 'C#', 'Python', 'WebGL', 'Three.js', 'Unity', 'WebRTC', 'Docker', 'Telegram Mini Apps', 'AI agents / MCP']

const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
}

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const visible = useMemo(() => projects.filter((p) => filter === 'all' || p.category === filter), [filter])

  return (
    <>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <ParticleField />
      <CursorGlow />
      <div className="noise" aria-hidden />

      <nav className="nav">
        <a href="#top" className="logo">s1mp0l<span>_</span></a>
        <div className="links">
          <a href="#about">about</a>
          <a href="#projects">projects</a>
          <a href="#contact">contact</a>
        </div>
      </nav>

      <main id="top">
        <section className="hero">
          <motion.p className="mono kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <span className="dot" /> available for interesting things
          </motion.p>
          <h1 className="glitch" data-text="Ilya / s1mp0l">
            <ScrambleText text="Ilya / s1mp0l" />
          </h1>
          <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }}>
            Developer who builds <em>games</em>, <em>web apps</em>, <em>renderers</em>, <em>databases</em> and
            <em> AI agents</em> — from raw WebGL and C to Telegram Mini Apps.
          </motion.p>
          <motion.div className="cta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
            <a className="btn primary" href="#projects">See projects</a>
            <a className="btn" href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a>
          </motion.div>
          <div className="scroll-hint mono">scroll</div>
        </section>

        <section id="about" className="section">
          <motion.h2 {...reveal}><span className="mono num">01.</span> About</motion.h2>
          <motion.div className="about" {...reveal}>
            <p>
              I like going deep: writing a database to understand storage engines, a WebGL renderer to understand
              the GPU, an agent to play Minecraft. Then I ship real products — multiplayer games, meeting apps,
              mini apps, and the tooling that helps me build them faster.
            </p>
            <ul className="stack">
              {stack.map((s, i) => (
                <motion.li key={s} initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}>
                  {s}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </section>

        <section id="projects" className="section">
          <motion.h2 {...reveal}><span className="mono num">02.</span> Projects</motion.h2>
          <div className="filters">
            {categories.map((c) => (
              <button key={c.id} className={filter === c.id ? 'active' : ''} onClick={() => setFilter(c.id)}>
                {filter === c.id && <motion.span layoutId="pill" className="pill" />}
                <span>{c.label}</span>
              </button>
            ))}
          </div>
          <motion.div layout className="grid">
            <AnimatePresence mode="popLayout">
              {visible.map((p) => (
                <motion.div
                  key={p.repo}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35 }}
                  className={p.featured ? 'cell featured' : 'cell'}
                >
                  <TiltCard href={`${GITHUB}/${p.repo}`} className="card">
                    <div className="card-top mono">
                      <span>{categories.find((c) => c.id === p.category)?.label}</span>
                      <span className="arrow">↗</span>
                    </div>
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>
                    <ul className="tags mono">
                      {p.tags.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        <section id="contact" className="section contact">
          <motion.h2 {...reveal}><span className="mono num">03.</span> Let's build something</motion.h2>
          <motion.p {...reveal} className="lead">Got an idea for a game, a product or a weird experiment? Ping me.</motion.p>
          <motion.div {...reveal} className="cta">
            <a className="btn primary" href={GITHUB} target="_blank" rel="noreferrer">github.com/s1mp0l</a>
          </motion.div>
        </section>
      </main>

      <footer className="mono">© 2026 s1mp0l — built with React, Framer Motion & a bit of canvas magic</footer>
    </>
  )
}
