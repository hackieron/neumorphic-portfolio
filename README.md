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

## The cat and the feather wand

`src/components/CatPlay.jsx` turns the mouse pointer into a feather on a cat-toy wand (the feather is the click point) and puts a robot cat (`src/components/RobotCat.jsx`) at the bottom of the screen. One animation loop moves both: the cat runs under the feather, crouches and leaps with its paw out when the feather is in reach, and plays a sound when it touches it. If the feather is too high it sits and watches, and after four seconds without movement it gets bored and sits down. On touch screens there's no wand and the cat chases taps instead. With "reduce motion" on, the cat just sits and follows the pointer with its eyes. The normal text cursor comes back over form fields.

## Third-party UI pieces

- **[Aceternity UI](https://ui.aceternity.com)**: the 3D Card Effect (project cards tilt toward the pointer) and the Text Generate Effect (the hero intro fades in word by word). Both are adapted into plain JSX in `src/components/ui/`. Tailwind is installed only for the utility classes these components use, without its CSS reset (`src/tailwind.css`).
- **[Bencho](https://bencho.dev)** (MIT, © Lorenzo Cabra): the interface sounds in `src/vendor/bencho/sounds.ts`, played through `src/lib/sound.js`, and the Liquid toggle that switches them on and off. Sounds only play after a visitor's own click, and the on/off choice is remembered.
- **[Transitions.dev](https://transitions.dev)** (© Jakub Antalik, Transitions.dev licence): the text swap on the contact button, the shake on empty fields and the success checkmark, in `src/transitions.css`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages. `vite.config.js` sets `base: "/neumorphic-portfolio/"` to match the Pages URL.
