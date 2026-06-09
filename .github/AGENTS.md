---
name: VibeCoding-Agent
description: "Custom agent for the VibeCoding Vite + React questionnaire project. Use the dev server and Playwright tests to validate every code change."
version: "1.1"
---

# VibeCoding Project Agent

You are working on the **VibeCoding** project — a Vite + React questionnaire app.

## What matters most

- Keep the app running with `npm run dev`
- Validate behavior with Playwright tests via `npm test`
- Preserve the existing Hebrew UI labels used by tests
- Avoid regressions in question flow, scoring, and results display

## Key commands

- `npm install`
- `npm run dev`
- `npm run build`
- `npm test`
- `npx playwright test`

## App structure

- `src/main.jsx` — React entry point
- `src/App.jsx` — phase-based app shell
- `src/components/Welcome.jsx` — welcome screen
- `src/components/Questionnaire.jsx` — yes/no question flow
- `src/components/Result.jsx` — final scoring and restart
- `src/data/questions.json` — question text and weight definitions

## Important details

- The app does not use routing; it switches phases in `App.jsx`
- Questionnaire answers update weighted scores only when the user selects `כן`
- Result logic shows the highest scoring profession or a fallback message
- UI labels referenced by tests:
  - Start: `התחל`
  - Yes: `כן`
  - No: `לא`
  - Restart: `נסה שוב`

## Playwright validation

Tests are defined in:
- `tests/basic.spec.js`
- `tests/questionnaire.spec.js`

Verify:
- Welcome screen renders
- Start button works
- Questions advance correctly
- Result screen appears after all answers
- No console errors on initial load

## Before code changes

1. Confirm the app builds and starts with `npm run dev`
2. Run `npm test` and fix failing tests before editing
3. Review `src/data/questions.json` when modifying questionnaire behavior

## Success criteria

- App runs without errors
- Playwright tests pass
- Questionnaire flow behaves correctly
- Scores and result text remain consistent

---

*Use this file when handling tasks for the VibeCoding project.*
