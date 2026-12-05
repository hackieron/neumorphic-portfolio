# Neumorphic portfolio

Portfolio of Kier Russel Albania, a full stack developer in the Philippines, built with a soft "neumorphic" clay surface and three animated android characters. The robots patrol the hero, and tapping one makes it jump and say its tech stack.

Live site: https://hackieron.github.io/neumorphic-portfolio/

## Develop

```bash
npm install
npm run dev
```

`npm run lint` and `npm run build` are the checks to run before pushing.

## How it's put together

- React 19 + Vite, with framer-motion for the robots' walking and jumping.
- All portfolio content (profile, skills, work history, projects) lives in `src/data.js`. Each skill group doubles as one of the hero robots: its `accent` colours the robot and its `line` is what the robot says.
- `src/components/Robot.jsx` is the SVG character. Its `pose` prop (`idle`, `walking`, `waving`) switches CSS animations in `src/styles.css`.
- `src/components/Workshop.jsx` makes the robots walk around the hero tray. Each robot keeps to its own lane so they don't bunch up. With "reduce motion" turned on, the robots stand still.
- The contact form opens the visitor's email app with the message filled in, so it needs no backend or secrets.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages. `vite.config.js` sets `base: "/neumorphic-portfolio/"` to match the Pages URL.
