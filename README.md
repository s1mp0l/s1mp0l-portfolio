# s1mp0l portfolio — `ilya@s1mp0l-os:~$`

Personal portfolio styled as an Ubuntu/GNOME desktop. React 19 + TypeScript + Vite + Framer Motion.

- GRUB menu (↑/↓/Enter) → systemd-style boot log → GNOME desktop (boot is skipped for the rest of the session)
- Top bar with clock and quick settings (Restart / Power Off), left dock, app grid, desktop icons
- Draggable, resizable, maximizable windows with Yaru-like header bars
- **Terminal** (aubergine, of course): `help`, `neofetch`, `ls`, `cd`, `cat`, `projects`, `open <repo>`,
  `nautilus`, history (↑/↓), Tab completion, Ctrl+L/Ctrl+C and a few easter eggs (`sudo`, `apt install`, `cowsay`)
- **Files**: browse `~/projects/<category>/<repo>` and open READMEs or GitHub links
- **Text Editor** and **Settings → About**

All content comes from `src/data/projects.ts`; the virtual file system is built from it in `src/os/fs.ts`.

```bash
npm install
npm run dev
npm run build
```

Deployed on Cloudflare Workers (static assets) at portfolio.s1mp0l.net — see [DEPLOY.md](DEPLOY.md).
