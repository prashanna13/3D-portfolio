# Personal Portfolio Website

This project is a real React + Vite application (JSX compiled at build time by
`@vitejs/plugin-react` — no CDN React/Babel-in-browser anymore).

## Structure

- `index.html` — minimal Vite HTML entry (loader markup + `<div id="root">` + script tag).
- `src/main.jsx` — mounts `<App />`.
- `src/App.jsx` — top-level component, assembles all sections/pages.
- `src/components/` — one component per section (Navbar, Hero, About, Work, etc).
- `src/data/` — editable content (projects list, photo sets, nav items, skills).
- `src/hooks/` — `useLoader` (loader screen + aperture SVG animation).
- `src/utils/` — small shared helpers (`prefersReducedMotion`).
- `src/index.css` — all global styles (design tokens + component styles).
- `public/` — static assets served as-is: the two 3D `.gltf` models + textures,
  and the photo galleries (`wedding/`, `bhaktapur/`, `analog/`) and portrait image.

See `NOTES.txt` in the project root for a line-by-line account of what was
installed and what was changed during the React/Vite refactor.

## Local development

```bash
npm install
npm run dev
```

The site will be available at:

- http://localhost:3000

## Production build

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deploy

This project is ready for static hosting on services such as Netlify, Vercel, or GitHub Pages.

### Netlify

1. Push the project to GitHub.
2. Import the repository in Netlify.
3. Set the build command to: `npm run build`
4. Set the publish directory to: `dist`

### Vercel

1. Import the project in Vercel.
2. Framework preset: Other / Vite.
3. Build command: `npm run build`
4. Output directory: `dist`

---

This setup supports fast local iteration and production deployment in a real-time workflow.
