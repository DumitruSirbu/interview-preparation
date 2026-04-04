# CLAUDE.md — Project Context for Claude Code

> This file captures the full context of the `nodejs-interview` project.
> Paste it into any new Claude Code session to resume work with complete awareness
> of decisions made, file structure, and conventions used.

---

## 1. Project Overview

**Name:** `interview-preparation` — Senior Developer Interview Prep Kit
**Purpose:** A self-contained static web app that loads Q&A data from per-topic JSON
files and renders an interactive accordion UI with a collapsible sidebar. Covers
Node.js, TypeScript, NestJS, React, PostgreSQL, Design Patterns, Algorithms & DS,
Code Principles, and Infrastructure.
**Constraint:** No build step, no npm dependencies, no framework — pure HTML + CSS + JS
that runs from any local HTTP server (e.g. `npx serve .`).

> **Important:** `fetch()` is used to load JSON files, so the project must be served
> over HTTP — it will not work when opened as a `file://` URL directly in the browser.
> Run `npx serve .` or use VS Code Live Server.

---

## 2. File Structure

```
interview-preparation/
├── index.html              # Shell — sidebar layout, zero inline CSS/JS/data
├── styles.css              # All styling — blue/amber palette, sidebar, responsive
├── app.js                  # All JS logic: fetches topic JSONs, routing, renders DOM
├── CLAUDE.md               # This file
├── README.md               # Project overview and quick-start
└── questions/
    ├── nodejs.json         # 14 categories, 59 questions
    ├── typescript.json     # 6 categories,  26 questions
    ├── nestjs.json         # 8 categories,  24 questions
    ├── react.json          # 7 categories,  39 questions
    ├── postgres.json       # 6 categories,  39 questions
    ├── designPatterns.json # 4 categories,  28 questions
    ├── algorithms.json     # 9 categories,  41 questions
    ├── principles.json     # 6 categories,  32 questions
    └── infra.json          # 6 categories,  32 questions
```

### Why per-topic files?
- Each topic is independently loadable — adding a new topic requires only a new JSON
  file and one line in the `TOPICS` array in `app.js`.
- All files are loaded in parallel via `Promise.all` at startup.
- Adding/editing questions never requires touching `index.html`, `styles.css`, or `app.js`.
- `app.js` is wrapped in an IIFE `(function(){ 'use strict'; ... })()` using ES5-compatible
  syntax to avoid parser edge cases with HTML answer strings.

---

## 3. Topic JSON Schema

Each topic file is an array of category objects:

```json
[
  {
    "cat": "1. Category Name",
    "items": [
      {
        "id": "nodejs_001",
        "q": "The question text (plain string)",
        "a": "The answer HTML string — may contain <ul>, <ol>, <li>, <pre>, <code>, <strong>, <table>, <br>"
      }
    ]
  }
]
```

### `id` field
Every question has a stable `id` of the form `{prefix}_{NNN}` (e.g. `nodejs_001`, `pg_039`, `dp_014`, `algo_007`).
IDs are sequential per file and were generated once by `/tmp/add_ids.js`.
**Never change or reuse an `id`** — they are the key for the localStorage read-state store.
When adding new questions, continue the sequence (check the last `id` in the file and increment).

Prefixes per file:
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

### Rules for answer HTML (`a` field)
- Use only inline HTML: `<ul>`, `<ol>`, `<li>`, `<pre>`, `<code>`, `<strong>`,
  `<em>`, `<br>`, `<table>`, `<tr>`, `<th>`, `<td>`, `<p>`, `<h4>`
- **Never use JavaScript template literals (backticks) inside the JSON string values.**
  This was the root cause of the original bug — backtick strings containing `$1`, `$2`
  (PostgreSQL placeholders) and nested backticks broke JS parsing.
- **Never use raw `<` or `>` inside answer strings.** Always escape as `&lt;` `&gt;`.
- **Never use `&` raw.** Escape as `&amp;`.
- Arrow functions in code examples: write as `=&gt;` (HTML entity) inside the `a` string.
- Special chars: `&mdash;` (—), `&rarr;` (→), `&lt;` (<), `&gt;` (>), `&amp;` (&), `&middot;` (·)

---

## 4. Current Content — 66 Categories, 320 Questions

### Node.js (`questions/nodejs.json`) — 14 categories, 59 questions
| Category | Q |
|---|---|
| Core Node.js Architecture | 10 |
| Asynchronous Patterns | 8 |
| Streams & Buffers | 4 |
| HTTP & Networking | 5 |
| Performance & Optimization | 3 |
| Security | 3 |
| Testing | 3 |
| Databases & ORMs | 3 |
| Architecture & Patterns | 4 |
| DevOps & Production | 4 |
| TypeScript with Node.js | 2 |
| Node.js Internals & Advanced | 3 |
| Microservices & Real-World Scenarios | 4 |
| Node.js Ecosystem & Tooling | 3 |

### TypeScript (`questions/typescript.json`) — 6 categories, 26 questions
| Category | Q |
|---|---|
| Type System Fundamentals | 6 |
| Generics | 5 |
| Type Narrowing & Guards | 4 |
| Decorators & Metadata | 3 |
| Advanced Patterns | 4 |
| Configuration & Tooling | 4 |

### NestJS (`questions/nestjs.json`) — 8 categories, 24 questions
| Category | Q |
|---|---|
| Core Concepts & Architecture | 4 |
| Controllers | 3 |
| Services & Providers | 2 |
| Guards | 3 |
| Pipes & Validation | 3 |
| Interceptors & Exception Filters | 2 |
| Database with TypeORM | 3 |
| Advanced Features | 4 |

### React (`questions/react.json`) — 7 categories, 39 questions
| Category | Q |
|---|---|
| Core Concepts & JSX | 6 |
| Hooks | 9 |
| Component Patterns | 5 |
| State Management | 5 |
| Performance Optimization | 5 |
| React Ecosystem | 5 |
| Testing React | 4 |

### PostgreSQL (`questions/postgres.json`) — 6 categories, 39 questions
| Category | Q |
|---|---|
| PostgreSQL — Fundamentals | 8 |
| PostgreSQL — Indexes & Query Performance | 7 |
| PostgreSQL — Data Modeling | 6 |
| PostgreSQL — Advanced Features | 8 |
| PostgreSQL — Transactions & Locking | 5 |
| PostgreSQL — Administration & Operations | 5 |

### Design Patterns (`questions/designPatterns.json`) — 4 categories, 28 questions
| Category | Q |
|---|---|
| Creational Patterns | 7 |
| Structural Patterns | 6 |
| Behavioral Patterns | 8 |
| Architectural Patterns | 7 |

### Algorithms & DS (`questions/algorithms.json`) — 9 categories, 41 questions
| Category | Q |
|---|---|
| Complexity & Big O | 5 |
| Arrays & Strings | 6 |
| Linked Lists | 5 |
| Stacks & Queues | 4 |
| Trees & Binary Search Trees | 5 |
| Graphs & Graph Algorithms | 5 |
| Sorting & Searching | 3 |
| Dynamic Programming | 5 |
| Hash Tables & Sets | 3 |

### Code Principles (`questions/principles.json`) — 6 categories, 32 questions
| Category | Q |
|---|---|
| SOLID Principles | 6 |
| DRY, KISS, YAGNI & Core Heuristics | 6 |
| Object-Oriented Principles | 5 |
| Functional Programming Principles | 5 |
| Clean Code Practices | 5 |
| Code Quality & Maintainability | 5 |

### Infrastructure (`questions/infra.json`) — 6 categories, 32 questions
| Category | Q |
|---|---|
| Docker & Containerisation | 6 |
| Kubernetes | 7 |
| CI/CD Pipelines | 5 |
| AWS Core Services | 6 |
| Infrastructure as Code | 4 |
| Monitoring & Observability | 4 |

**Total: 66 categories, 320 questions across 9 topics.**

### Answer quality standard (established with React topic)
All answers follow a consistent rich-HTML pattern:
- Opening `<p>` with a clear conceptual explanation
- `<h4>` subsections (e.g. "How it works", "When to use", "Common pitfalls")
- `<pre>` code blocks showing real patterns, good vs bad examples
- `<table>` comparison tables for options/tradeoffs
- Decision guides ("When to use X vs Y")
- Mental models and gotchas

### Notable gaps / areas to expand
- New topic: **Redis** — data structures, persistence, pub/sub, cluster, eviction
- New topic: **System Design** — rate limiter, URL shortener, chat system

---

## 5. index.html — Current Structure

Two-column layout: collapsible sidebar + main content area.

```html
<div class="progress-bar-wrap"><div class="progress-bar" id="prog"></div></div>

<div class="app-layout">
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-header">
      <div class="sidebar-logo">...</div>
      <button class="sidebar-toggle" id="sidebar-toggle">&#9664;</button>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section-label">Topics</div>
      <div id="nav-topics"></div>         <!-- built by app.js -->
    </nav>
    <div class="sidebar-footer">
      <span id="totalQ">—</span> questions
      <span id="catCount">—</span> sections
    </div>
  </aside>

  <div class="sidebar-overlay" id="sidebar-overlay"></div>

  <main class="main-content">
    <div class="mobile-topbar">
      <button id="mobile-menu-btn">&#9776;</button>
      <span class="mobile-title">Interview Kit</span>
    </div>
    <div class="content-inner">
      <header class="page-header">
        <div class="badge">Interview Prep Kit</div>
        <h1><span id="topic-title">Loading…</span></h1>
        <p class="subtitle" id="topic-subtitle"></p>
      </header>
      <div class="controls">
        <input type="text" id="search" ...>
        <button id="btn-expand">Expand All</button>
        <button id="btn-collapse">Collapse All</button>
        <div class="open-stat"><strong id="openQ">0</strong> open</div>
        <div class="read-stat"><strong id="readQ">0</strong> read</div>
      </div>
      <div id="loading">Loading questions…</div>   <!-- SIBLING of root, not child -->
      <div id="error-msg"></div>                    <!-- SIBLING of root, not child -->
      <div id="root"></div>
    </div>
  </main>
</div>
```

> **Critical:** `#loading` and `#error-msg` must be siblings of `#root`, not children.
> `renderTopic()` does `root.innerHTML = ''` which would destroy them if they were inside.

---

## 6. styles.css — Design System

### CSS Variables (defined on `:root`)
```css
--bg:         #0b1629   /* page background — deep navy */
--surface:    #0f2040   /* card/panel background */
--border:     #1c3a5e   /* default border color */
--accent:     #4895ef   /* primary blue accent */
--accent2:    #f4a261   /* secondary amber accent */
--accent-dim: rgba(72,149,239,0.12)  /* accent background tint */
--text:       #c8d8f0   /* body text */
--muted:      #7a8faa   /* secondary/helper text */
--code-color: #56d0f0   /* cyan for code/pre */
--sidebar-w:  248px     /* sidebar width (expanded) */
--radius:     10px
--tr:         0.28s cubic-bezier(0.4,0,0.2,1)
```

> **Color palette** is blue + amber — chosen to be safe for red-green color blindness
> (deuteranopia/protanopia). No red or green anywhere in the UI.

### Fonts
- **Syne** — body text and headings (weights 400, 700, 800)
- **JetBrains Mono** — badges, stats, code, question numbers (weights 400, 700)

### Key Classes
| Class | Purpose |
|---|---|
| `.app-layout` | CSS grid: sidebar + main two-column layout |
| `.sidebar` | Fixed left panel, `width: var(--sidebar-w)`, collapses to 52px |
| `.sidebar-toggle` | Button to toggle `body.sidebar-collapsed` |
| `.nav-item` | Sidebar topic link (icon + label + count) |
| `.nav-item.active` | Highlighted current topic |
| `.sidebar-overlay` | Semi-transparent backdrop for mobile |
| `.mobile-topbar` | Top bar shown only on small screens |
| `.content-inner` | Max-width 860px centered content |
| `.badge` | Pill badge with accent border |
| `.controls` | Flex row: search + buttons + open/read counts |
| `.btn` | Styled button with hover accent effect |
| `.open-stat` | Counter showing number of open accordion items |
| `.read-stat` | Counter showing number of read questions (`#readQ`) |
| `.category` | Section wrapper for one category group |
| `.cat-title` | Category heading with glowing dot `::before` |
| `.qa-item` | Single accordion card |
| `.qa-item.open` | Open state — accent border + tinted header |
| `.qa-item.read` | Read state — cyan border tint, dimmed text, filled read button |
| `.qa-q` | Clickable question row (num + read-btn + text + chevron) |
| `.read-btn` | Circular toggle button (✓) to mark question as read/unread |
| `.qa-ans` | Collapsible answer panel (`max-height: 0` → `4000px`) |
| `.hidden` | `display: none !important` — used by search filter |
| `#prog` | Fixed top progress bar, width set by JS |

### Sidebar collapse
```css
body.sidebar-collapsed .sidebar { width: 52px; }
body.sidebar-collapsed .nav-label,
body.sidebar-collapsed .nav-count { opacity: 0; pointer-events: none; }
/* Mobile: sidebar slides in from left */
body.mobile-sidebar-open .sidebar { transform: translateX(0); }
body.mobile-sidebar-open .sidebar-overlay { opacity: 1; pointer-events: auto; }
```

---

## 7. app.js — Architecture

### TOPICS registry
```javascript
var TOPICS = [
  { id: 'nodejs',         label: 'Node.js',          icon: '⬡',   file: 'questions/nodejs.json'         },
  { id: 'typescript',     label: 'TypeScript',        icon: '⟦⟧',  file: 'questions/typescript.json'     },
  { id: 'nestjs',         label: 'NestJS',            icon: '⬡⬡',  file: 'questions/nestjs.json'          },
  { id: 'react',          label: 'React',             icon: '⚛',   file: 'questions/react.json'           },
  { id: 'postgresql',     label: 'PostgreSQL',        icon: '🐘',  file: 'questions/postgres.json'        },
  { id: 'designPatterns', label: 'Design Patterns',   icon: '◈',   file: 'questions/designPatterns.json'  },
  { id: 'algorithms',     label: 'Algorithms & DS',   icon: '⟨⟩',  file: 'questions/algorithms.json'      },
  { id: 'principles',     label: 'Code Principles',   icon: '◎',   file: 'questions/principles.json'      },
  { id: 'infra',          label: 'Infrastructure',    icon: '⬢',   file: 'questions/infra.json'           }
];
```
Adding a new topic = one object here + one JSON file. No other changes needed.

### Boot sequence
```
Promise.all(TOPICS.map(t => fetch(t.file).then(r => r.json()).then(cats => grouped[t.id] = cats)))
  → buildSidebar()        — renders nav-topics links with question counts
  → setupSidebarToggle()  — wires sidebar-toggle button
  → setupMobileMenu()     — wires mobile-menu-btn + overlay
  → handleRoute()         — reads location.hash, renders first topic
  → window.on('hashchange', handleRoute)
```

### State
```
grouped   — { topicId: [ category, … ] }  — populated at boot
localStorage['interviewKit_read'] — { questionId: true, … } — read state, persists across sessions
```

### Read state — localStorage
- Key: `interviewKit_read`
- Value: plain object — only `true` entries are stored; absence means unread
- Functions: `getReadState()`, `setRead(id, bool)`, `isRead(id)`
- **Browsers cannot write to local files** — read state lives in localStorage only.
  The `id` field in JSON is the stable lookup key; the JSON files themselves never change.

### Key functions
| Function | Purpose |
|---|---|
| `buildSidebar()` | Creates `.nav-item` links, fills `#totalQ` and `#catCount` |
| `handleRoute()` | Reads `location.hash`, falls back to first topic, calls `renderTopic()` |
| `renderTopic(id)` | Clears `#root`, builds all categories, wires search/controls/progress/read |
| `buildCategory(cat)` | Creates `.category` div with title + all Q&A items |
| `buildQA(item, num)` | Creates `.qa-item` accordion with read toggle button; restores read state from localStorage |
| `filterItems(query)` | Toggles `.hidden` on items/categories matching search |
| `setupControls()` | Wires expand-all / collapse-all buttons |
| `updateProgress()` | Sets `#prog` width = open/total % |
| `updateReadCount()` | Updates `#readQ` counter from current `.qa-item.read` elements |
| `getReadState()` | Reads and parses `localStorage['interviewKit_read']` |
| `setRead(id, bool)` | Writes one entry to the localStorage read-state object |
| `isRead(id)` | Returns true if question `id` is in the read-state store |
| `stripNum(str)` | Removes leading `"N. "` from category names for display |
| `escapeHtml(str)` | Escapes `&`, `<`, `>`, `"` in question text (XSS prevention) |

### DOM IDs referenced
`#root`, `#loading`, `#error-msg`, `#totalQ`, `#openQ`, `#readQ`, `#catCount`,
`#search`, `#btn-expand`, `#btn-collapse`, `#prog`, `#nav-topics`,
`#sidebar-toggle`, `#mobile-menu-btn`, `#sidebar-overlay`,
`#topic-title`, `#topic-subtitle`

---

## 8. Key Engineering Decisions & Bug History

### Bug: "Uncaught SyntaxError: Unexpected identifier '$'"
**Root cause:** Original version stored Q&A as JS objects with backtick template
literals. PostgreSQL answers contained `$1`, `$2` and nested backticks, breaking
the JS parser.
**Fix:** All data moved to JSON files. No backticks anywhere in data.

### Bug: Questions not appearing at all (TypeError on null)
**Root cause:** `#loading` and `#error-msg` were children of `#root` in HTML.
`renderTopic()` called `root.innerHTML = ''` first, removing them from the DOM.
The next `getElementById('loading').classList.add('hidden')` returned `null` → TypeError → execution stopped.
**Fix:** Moved `#loading` and `#error-msg` to be siblings of `#root`, not children.

### Color palette — blue/amber (not original green)
**Reason:** User requested a palette safe for red-green color blindness.
Blue (#4895ef) + amber (#f4a261) + cyan (#56d0f0) are all distinguishable for
deuteranopia and protanopia. The original green (#3ddc84) was replaced entirely.

### Per-topic JSON files (questions/ folder)
**Reason:** User requested splitting by topic for maintainability. Each topic is
a self-contained file; `Promise.all` loads them in parallel; the TOPICS array is
the single source of truth for which topics exist.

### Category number gap (14 → 17 in original data)
**Reason:** Node.js categories were numbered 1–14, PostgreSQL started at 17.
`stripNum()` removes the numeric prefix from all displayed category names, making
the gap invisible to users without renumbering the data.

### Why `max-height` animation?
CSS cannot transition `height: auto`. The `max-height: 3000px` trick is the
standard CSS-only workaround. Easing is tuned so animation feels natural.

### Why IIFE in app.js?
Keeps all variables out of global scope with strict mode, without requiring ES
modules (which need correct MIME types in some server environments).

### Bug: Read toggle button invisible (color same as background)
**Root cause:** `.read-btn` was styled with `color: var(--border)` (`#1c3a5e`) and
`border: 1.5px solid var(--border)`. The card background is `var(--surface)` (`#0f2040`),
making the button essentially invisible — dark blue on dark navy.
**Fix:** Changed to `color: var(--muted)` (`#7a8faa`) and `border-color: var(--muted)`,
giving the button clear grey visibility in its default unread state.
**Lesson:** Never use `var(--border)` for foreground/text color on `var(--surface)` backgrounds
— the contrast ratio is too low. Use `var(--muted)` as the minimum visible foreground color.

### Why read state is in localStorage, not the JSON files
Browsers have no API to write to local files fetched via `fetch()`. The JSON files are
read-only from the browser's perspective. localStorage is the correct persistence layer
for static sites. The `id` field in each question provides the stable key.

---

## 9. How to Extend

### Add questions to an existing topic
Edit the relevant file in `questions/` and append to the `items` array:
```json
{ "q": "Your question?", "a": "Answer with <strong>HTML</strong> and <code>code</code>." }
```

### Add a new category to an existing topic
Append to the root array of the topic's JSON file:
```json
{ "cat": "N. New Category", "items": [ { "q": "...", "a": "..." } ] }
```

### Add a new topic entirely
1. Create `questions/myTopic.json` with the schema above.
2. Add one entry to the `TOPICS` array in `app.js`:
   ```javascript
   { id: 'myTopic', label: 'My Topic', icon: '◉', file: 'questions/myTopic.json' }
   ```
That's it — sidebar, routing, and counting update automatically.

**Checklist before adding answer HTML:**
- [ ] `<` escaped as `&lt;`, `>` as `&gt;`
- [ ] `&` escaped as `&amp;` (except in valid entities)
- [ ] Arrow functions as `=&gt;`
- [ ] No backtick characters
- [ ] No `${` sequences
- [ ] `id` field added, continuing the file's sequence (e.g. if last is `nodejs_059`, new one is `nodejs_060`)
- [ ] JSON valid — verify with: `node -e "require('./questions/myTopic.json')"`

---

## 10. Suggested Next Tasks

### Content
- [ ] New topic: **Redis** — data structures, persistence, pub/sub, cluster, eviction
- [ ] New topic: **System Design** — rate limiter, URL shortener, chat system
- [ ] Expand thin Node.js categories (≤3 Q): Security, Testing, Performance, TypeScript, Internals, Ecosystem
- [ ] Expand thin Algorithms categories: Sorting & Searching, Hash Tables & Sets

### Features
- [ ] **Per-category read progress bars** — show read/total count per category using localStorage data
- [ ] **Category filter chips** — click category name to filter to just that section
- [ ] **Dark/light theme toggle** — CSS variables make this straightforward
- [ ] **Keyboard shortcuts** — `Ctrl+K` focus search, `Escape` clear, `n`/`p` navigate
- [ ] **Print / PDF mode** — `@media print` stylesheet, expands all answers
- [ ] **Quiz mode** — random single question, reveal on click, session score tracking

### Technical
- [ ] Add `package.json` with `serve`, `validate`, and `count` scripts
- [ ] Add JSON Schema + `ajv` validation
- [ ] GitHub Actions workflow to validate all JSON on PR

---

## 11. Running the Project

```bash
# Option 1 — npx serve (no install needed)
cd nodejs-interview
npx serve .
# Open http://localhost:3000

# Option 2 — Python
python3 -m http.server 3000

# Option 3 — VS Code Live Server
# Right-click index.html → "Open with Live Server"

# Count all questions across all topics
node -e "
const fs = require('fs');
const files = ['nodejs','typescript','nestjs','react','postgres','designPatterns','algorithms','principles','infra'];
let totalQ = 0, totalC = 0;
files.forEach(f => {
  const d = JSON.parse(fs.readFileSync('questions/' + f + '.json'));
  const q = d.reduce((s,c) => s + c.items.length, 0);
  console.log(f + ': ' + d.length + ' cats, ' + q + ' Q');
  totalQ += q; totalC += d.length;
});
console.log('TOTAL: ' + totalC + ' categories, ' + totalQ + ' questions');
"
```

---

## 12. Session History

1. Generate 100+ Node.js Q&A as HTML accordion → single-file HTML with inline data
2. Fix "Uncaught SyntaxError: '$'" → moved data to `questions.json`, escaped HTML entities
3. Continue with 100+ more questions (interrupted) → partial second `<script>` block
4. Extract into separate files → 4-file structure (`index.html`, `styles.css`, `app.js`, `questions.json`)
5. Add 100+ PostgreSQL questions → 6 new categories in `questions.json`
6. Generate CLAUDE.md context file → original version of this file
7. Rewrite for collapsible sidebar + multi-topic routing → full rewrite of all 3 source files;
   blue/amber color-blind-safe palette; hash-based routing; `Promise.all` parallel fetch
8. Fix "questions not appearing" bug → moved `#loading`/`#error-msg` outside `#root`
9. Add Design Patterns topic → `questions/designPatterns.json` (4 cats, 28 Q)
10. Split into per-topic files → `questions/` folder with `nodejs.json`, `postgres.json`,
    `designPatterns.json`; updated `app.js` TOPICS array
11. Add Algorithms & DS topic → `questions/algorithms.json` (9 cats, 41 Q); updated TOPICS
12. Update CLAUDE.md → this file (2026-03-28)
13. Add read/unread toggle — `id` field added to all 167 questions; circular ✓ button per question;
    read state persisted in `localStorage['interviewKit_read']`; `#readQ` counter in controls bar;
    fixed invisible button bug (border color was same as background)
14. Update CLAUDE.md → this file (2026-03-28)
15. Add 5 new topics — TypeScript (6 cats, 26 Q), NestJS (8 cats, 24 Q), React (7 cats, 39 Q),
    Code Principles (6 cats, 32 Q), Infrastructure (6 cats, 32 Q); updated TOPICS registry in app.js;
    React, TypeScript, NestJS, Principles answers use enhanced rich-HTML format with code examples,
    comparison tables, decision guides, and common pitfalls
16. Update CLAUDE.md + README → reflect 9 topics, 66 categories, 320 questions (2026-04-04)
