# React Course Explorer

Small React + Vite + Tailwind app for exploring courses, rendering Markdown content, and viewing a basic Admin users list.

## Tech Stack

- React + Vite
- React Router DOM
- Tailwind CSS
- react-markdown + remark-gfm
- react-syntax-highlighter
- localStorage for progress

## Features

- Course explorer with:
  - Sidebar: courses → topics → subtopics
  - Search by course/topic title
  - Breadcrumbs (Course → Topic → Subtopic)
  - Markdown rendering with:
    - Code blocks + syntax highlighting
    - Tables, blockquotes, lists (GFM)
- Progress tracking:
  - Mark subtopics complete
  - Completion % at topic + course level
  - Persisted in localStorage
- Admin tab:
  - Read-only users list from JSON
  - Loading / empty / error states
- Routing:
  - `/` – Course explorer
  - `/course/:courseIndex/topic/:topicIndex/subtopic/:subtopicIndex`
  - `/admin` – Admin users list
- Responsive layout and keyboard-friendly UI

## Getting Started

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

## Deployment

Deploy to Vercel or Netlify like any standard Vite app:

- Build command: `npm run build`
- Output directory: `dist`

## Architecture Overview

- `src/main.jsx` – React root + router
- `src/App.jsx` – Top-level layout + routes
- `src/components/Layout.jsx` – App shell + top navigation
- `src/components/Sidebar.jsx` – Course/topic/subtopic list + search
- `src/components/CourseExplorer.jsx` – Main course explorer view
- `src/components/Breadcrumbs.jsx` – Breadcrumb navigation for current selection
- `src/components/MarkdownRenderer.jsx` – Markdown + syntax highlighting
- `src/components/AdminUserList.jsx` – Admin users page
- `src/hooks/useLocalStorage.js` – Reusable localStorage hook
- `src/utils/progressUtils.js` – Helper functions for completion %

## Known Improvements / Ideas

- Add "Create/Edit course" UI with localStorage persistence
- Import/Export JSON of courses
- Better focus/keyboard management for nested sidebar items
- More robust error boundaries
