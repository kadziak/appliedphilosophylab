# appliedphilosophylab

APL Website — includes a React + Three.js prototype of a stress-response brain model.

## Development

```bash
npm install
npm run dev
```

Opens on http://localhost:5173. The `BrainStress` component is in
`src/components/BrainStress.tsx`; the demo harness in `src/App.tsx` has a
toggle button that switches between `calm` and `stress` states so the
amygdala pulse and PFC colour fade are visible.

## Build

```bash
npm run build
npm run preview
```

## Legacy static site

The earlier single-file HTML site is preserved at `public/legacy.html`
and is served at [`/legacy.html`](http://localhost:5173/legacy.html)
during development.
