# ⚛️ React Lectures — Visual Learning Series

4 interactive lecture presentations covering React fundamentals, designed for college classroom delivery.

## Lectures Covered

| # | Title | Topics | Duration |
|---|-------|--------|----------|
| 1 | Introduction to React | Virtual DOM, JSX, Architecture, Forms | 60 min |
| 2 | Components & Props | Functional, Class, Props, Composition | 50 min |
| 3 | Component Lifecycle | Mounting, Updating, Unmounting | 50 min |
| 4 | React Hooks | useState, useEffect, useContext | 60 min |

## Features

- 🖼️ **Animated SVG diagrams** for every concept
- ⚡ **Live interactive demos** embedded in slides
- 💻 **Syntax-highlighted copyable code** examples
- ⌨️ **Keyboard navigation** (← → arrows, Esc)
- 🎯 Slide dot navigation + progress bar
- 📱 Responsive layout

## Quick Start

```bash
npm install
npm run dev          # http://localhost:5173
```

## Deploy to Render (Free)

1. Push this folder to a GitHub repository
2. Go to [render.com](https://render.com) → New → Static Site
3. Connect your repo
4. Render auto-detects the `render.yaml` config
5. Deploy — live in ~2 minutes

## Deploy to GitHub Pages

```bash
# 1. Edit vite.config.js — set your repo name:
#    base: '/your-repo-name/'

# 2. Install gh-pages
npm install --save-dev gh-pages

# 3. Add to package.json scripts:
#    "deploy": "npm run build && gh-pages -d dist"

# 4. Deploy
npm run deploy

# 5. In GitHub repo Settings → Pages → Source: gh-pages branch
```

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `→` or `Space` | Next slide |
| `←` | Previous slide |
| `Esc` | Back to home |
| Click dot | Jump to slide |

## Structure

```
src/
├── data/
│   ├── lecture1.jsx    Intro to React (10 slides)
│   ├── lecture2.jsx    Components & Props (10 slides)
│   ├── lecture3.jsx    Lifecycle (10 slides)
│   └── lecture4.jsx    Hooks (11 slides)
├── components/
│   ├── CodeBlock.jsx           Syntax-highlighted code
│   ├── diagrams/Diagrams.jsx   All SVG diagrams
│   └── demos/Demos.jsx         Live interactive demos
├── pages/
│   ├── Home.jsx                Lecture selection page
│   └── LectureViewer.jsx       Full-screen slide viewer
└── styles/global.css           All styles
```

## Adding a New Lecture

1. Create `src/data/lecture5.jsx` following the same structure
2. Import and add it to `LectureViewer.jsx` and `Home.jsx`
3. Each slide is an object with a `render()` function returning JSX

---

## Credits

Created by **[Avii](https://github.com/avii2312)**

[![GitHub](https://img.shields.io/badge/GitHub-avii2312-181717?style=flat&logo=github)](https://github.com/avii2312)

---

Built with React 18 + Vite 5 + React Router 6. No other dependencies.
