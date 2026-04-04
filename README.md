# Interview Prep Kit

A self-contained static web app for senior developer interview preparation. No build step, no dependencies — just open in a browser via a local HTTP server.

## Topics

| Topic | Categories | Questions |
|---|---|---|
| Node.js | 14 | 59 |
| TypeScript | 6 | 26 |
| NestJS | 8 | 24 |
| React | 7 | 39 |
| PostgreSQL | 6 | 39 |
| Design Patterns | 4 | 28 |
| Algorithms & Data Structures | 9 | 41 |
| Code Principles | 6 | 32 |
| Infrastructure | 6 | 32 |
| **Total** | **66** | **320** |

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
npx serve .
```

Open [http://localhost:3000](http://localhost:3000)

**Option 2 — Python**

```bash
python3 -m http.server 3000
```

Open [http://localhost:3000](http://localhost:3000)

**Option 3 — VS Code Live Server**

Right-click `index.html` in the VS Code explorer → **Open with Live Server**

## File structure

```
interview-preparation/
├── index.html              # App shell — no inline JS or CSS
├── styles.css              # All styles
├── app.js                  # All logic
├── README.md               # This file
├── CLAUDE.md               # Full project context for Claude Code sessions
└── questions/
    ├── nodejs.json         # Node.js Q&A (14 cats, 59 Q)
    ├── typescript.json     # TypeScript Q&A (6 cats, 26 Q)
    ├── nestjs.json         # NestJS Q&A (8 cats, 24 Q)
    ├── react.json          # React Q&A (7 cats, 39 Q)
    ├── postgres.json       # PostgreSQL Q&A (6 cats, 39 Q)
    ├── designPatterns.json # Design Patterns Q&A (4 cats, 28 Q)
    ├── algorithms.json     # Algorithms & DS Q&A (9 cats, 41 Q)
    ├── principles.json     # Code Principles Q&A (6 cats, 32 Q)
    └── infra.json          # Infrastructure Q&A (6 cats, 32 Q)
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

- The `id` must be unique within its file. Continue the numeric sequence of the file you're editing.
- Answer strings are raw HTML — escape `<` as `&lt;`, `>` as `&gt;`, `&` as `&amp;`.
- No backticks in JSON string values.
- Validate JSON: `node -e "require('./questions/nodejs.json')"`

## ID prefixes per file

| File | Prefix | Last ID |
|---|---|---|
| `nodejs.json` | `nodejs` | `nodejs_059` |
| `typescript.json` | `ts` | `ts_026` |
| `nestjs.json` | `nest` | `nest_024` |
| `react.json` | `react` | `react_039` |
| `postgres.json` | `pg` | `pg_039` |
| `designPatterns.json` | `dp` | `dp_028` |
| `algorithms.json` | `algo` | `algo_041` |
| `principles.json` | `principles` | `principles_032` |
| `infra.json` | `infra` | `infra_032` |
