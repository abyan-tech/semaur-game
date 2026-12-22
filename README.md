# The Legend of Watu Semaur

A cinematic React + Vite adventure based on the Watu Semaur folklore.

## Games

- Word Scramble
- Arrange the Story
- Sentence Builder

## Run locally

```bash
npm install
npm run dev
```

## Checks

```bash
npm run build
npm run lint
```

Progress and scores are stored in browser LocalStorage. No backend or external API is used.

The hero uses a lightweight custom SVG illustration of Watu Semaur, with pure-CSS fog, particles, cloud motion, parallax, and level transitions.

## Audio

The adventure uses procedural Web Audio synthesis so it has no missing or
third-party media dependencies. The first user interaction unlocks the browser
audio context; music preferences and volumes are stored in LocalStorage.
