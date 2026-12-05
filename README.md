# Ruchitha Reddy · Data Engineer Portfolio

React + TypeScript + Vite. No UI framework; plain CSS, `lucide-react` icons, self-hosted fonts.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Deploy to Netlify
1. Push this folder to a GitHub repo (for example `ruchithareddyg27/portfolio`).
2. In Netlify: Add new site → Import from Git → pick the repo.
3. Build settings are read from `netlify.toml` (`npm run build`, publish `dist`). Click Deploy.

Vercel works the same way (framework preset: Vite).

## Edit content
Everything you'd change lives in `src/data/profile.ts`: summary, stats, cloud stack, experience, case studies, education, links.
Replace `public/Ruchitha_Reddy_Resume.pdf` to update the resume download.

## Features
- Neural-network data topology canvas (hover nodes; data packets flow sources → serve)
- Interactive metadata-driven pipeline demo with an editable control table, JSON view, and run log
- Command palette: `Ctrl/⌘ + K` or `/`
- Multi-cloud stack explorer (Azure, AWS, Lakehouse & Spark, Orchestration, Quality/DevOps/BI)
- Experience timeline, case studies, education, contact with copy-email
- Responsive down to 360px, keyboard accessible, respects reduced motion
