# TASKORA

TASKORA is a focused React assignment featuring a **Counter** and a **To-do list** in an Obsidian & Champagne visual theme. The interface uses Vite, React, plain CSS and Motion for React (`motion/react`).

## Run locally

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```

Vite prints the local address, usually `http://localhost:5173`.

To create a production build:

```bash
npm run build
```

## Assignment concepts covered

- `useState` for the counter value, task array and controlled input.
- Event handling with `onClick`, `onChange` and `onKeyDown` (Enter to add a task).
- State updates with functional setters.
- Immutable task updates using spread syntax, `map` and `filter`.
- Conditional rendering for validation, empty state, Clear All and counter status.
- Dynamic Total, Completed, Remaining and progress values.

## Motion for React effects

- Staggered hero text entrance.
- Scroll-linked spring parallax and gentle floating motion on the hero artwork.
- Hover and tap feedback on navigation links and action buttons.
- Scroll-triggered reveal for the Counter and To-do sections.
- Animated counter number, dial glow, orbital rings and action pulses.
- Task entrance/removal, completion feedback, statistics and progress-bar transitions.
- Reduced-motion preference support through `MotionConfig`.

## Project structure

```
TASKORA/
├── public/
│   ├── favicon.svg
│   └── taskora-hero.webp
├── src/
│   ├── components/
│   │   ├── Counter.jsx
│   │   ├── TaskItem.jsx
│   │   └── TodoApp.jsx
│   ├── styles/
│   │   ├── Counter.css
│   │   ├── global.css
│   │   └── TodoApp.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

The hero artwork is stored locally in `public/`, so the site does not depend on a remote image URL. Task and counter values are held in React state and reset when the page is refreshed.
