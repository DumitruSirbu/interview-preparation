# Interview Prep Kit

A self-contained static web app for senior developer interview preparation. No build step, no dependencies — just open in a browser via a local HTTP server.

## Topics

| Topic | Categories | Questions |
|---|---|---|
| Node.js | 14 | 59 |
| PostgreSQL | 6 | 39 |
| Design Patterns | 4 | 28 |
| Algorithms & Data Structures | 9 | 41 |
| **Total** | **33** | **167** |

## Features

- Accordion Q&A — click any question to expand the answer
- Collapsible sidebar with topic navigation
- Search across all questions in the current topic
- Expand All / Collapse All controls
- Read tracking — click the ✓ button on any question to mark it as read; state persists in `localStorage`
- Progress bar showing how many questions are currently open
- Mobile responsive

## How to run

You must serve the project over HTTP — opening `index.html` directly as a `file://` URL will not work because `fetch()` is blocked by the browser in that context.

**Option 1 — npx serve** (recommended, no install needed)

```bash
cd nodejs-interview
npx serve .
```

Open [http://localhost:3000](http://localhost:3000)

**Option 2 — Python**

```bash
cd nodejs-interview
python3 -m http.server 3000
```

Open [http://localhost:3000](http://localhost:3000)

**Option 3 — VS Code Live Server**

Right-click `index.html` in the VS Code explorer → **Open with Live Server**

## File structure

```
nodejs-interview/
├── index.html              # App shell — no inline JS or CSS
├── styles.css              # All styles
├── app.js                  # All logic
├── README.md               # This file
├── CLAUDE.md               # Full project context for Claude Code sessions
└── questions/
    ├── nodejs.json         # Node.js Q&A
    ├── postgres.json       # PostgreSQL Q&A
    ├── designPatterns.json # Design Patterns Q&A
    └── algorithms.json     # Algorithms & Data Structures Q&A
```

## Adding questions

Each JSON file follows this schema:

```json
[
  {
    "cat": "1. Category Name",
    "items": [
      {
        "id": "nodejs_060",
        "q": "Your question?",
        "a": "Answer with <strong>HTML</strong> and <code>inline code</code>."
      }
    ]
  }
]
```

- The `id` must be unique across all files. Continue the numeric sequence of the file you're editing.
- Answer strings are raw HTML — escape `<` as `&lt;`, `>` as `&gt;`, `&` as `&amp;`.
- No backticks in JSON string values.
- Validate JSON: `node -e "require('./questions/nodejs.json')"`
