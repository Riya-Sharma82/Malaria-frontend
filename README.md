# Malaria screening UI (prototype)

A React + Vite frontend for a malaria screening flow: sign in, upload a blood-cell image, see a prediction with a confidence score and class probabilities, and keep a history of saved reports.

**The prediction is simulated.** `src/pages/Analyze.jsx` produces the result with `Math.random()` after a short delay; no model or API is connected. This repository is the interface only, built as coursework. Nothing here is a diagnosis.

### Run

```bash
npm install
npm run dev
```

### Structure

- `src/pages`: Home, Analyze, Reports, SignIn, About
- `src/context`: auth (localStorage-backed) and the reports store
- Protected routes for Analyze and Reports

### Stack

React 19, Vite, React Router 7
