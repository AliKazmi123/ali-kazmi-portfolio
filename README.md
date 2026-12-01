# Ali Hussain Kazmi · Engineering Portfolio

A responsive React and Vite portfolio with a Three.js coding workstation, a GitHub contribution calendar, React Spring motion, eight project case studies and an experience timeline.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

## Build and preview

```sh
npm run build
npm run preview
```

The production build is in `dist/`. It can be served by a static host, including from a subdirectory. No environment variables or GitHub credentials are required.

## Source structure

- `src/main.jsx` mounts the React app.
- `src/pages/HomePage.jsx` assembles the portfolio sections.
- `src/layout/` contains the shared layout, navigation, and brand link.
- `src/components/` contains page sections and reusable UI. The GitHub calendar, Three.js hero, and project details have their own folders.
- `src/hooks/`, `src/data/`, and `src/styles/` contain shared hooks, portfolio content, and styles.

## Update content

- Edit biography links, projects, experience, skills, and featured repositories in `src/data/content.js`.
- Replace the résumé in `public/assets/` using the existing filename, or update its path in `src/data/content.js`.
- The calendar supports the past 12 months and each calendar year returned by the public GitHub Contributions API maintained by Jogruber. The full bundled history remains available if the feed fails. Contributions include other qualifying activity in addition to commits.
- The project artwork contains illustrative interface concepts. The hero animation respects reduced-motion preferences and includes a still image for browsers without WebGL. Recommendations are linked directly to LinkedIn.
