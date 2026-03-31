# HabitFlow 🌊

A glassmorphism habit tracker built with React + Vite. Track daily habits, monitor streaks, and visualize your weekly progress — all persisted locally in the browser.

![React](https://img.shields.io/badge/React-18-61dafb?style=flat&logo=react) ![Vite](https://img.shields.io/badge/Vite-5-646cff?style=flat&logo=vite) ![Recharts](https://img.shields.io/badge/Recharts-2-22d3ee?style=flat)

---

## Features

- **Daily habit checklist** — check off habits as you complete them, uncheck to undo
- **Streak counter** — each habit tracks its current streak with a live progress bar
- **Weekly bar chart** — visualizes completion rate for the last 7 days using Recharts
- **Add / delete habits** — type a name and press Enter or click + Add; remove with ×
- **Persistent state** — all data saved to `localStorage`, survives page refreshes
- **Glassmorphism UI** — animated ambient orbs, subtle grid, frosted glass panels

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Unzip the project
unzip habitflow.zip
cd habitflow

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
habitflow/
├── index.html                  # App entry point, loads Google Fonts
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                # React root render
    ├── App.jsx                 # Root component, layout & header
    ├── App.module.css
    ├── index.css               # Global styles, CSS variables, glass utility class
    ├── hooks/
    │   └── useHabits.js        # All state, localStorage, streak & week logic
    └── components/
        ├── Background.jsx      # Animated ambient orbs + dot grid
        ├── StatCards.jsx       # 3 summary metric cards (done, streak, rate)
        ├── HabitList.jsx       # Add input + renders list of HabitItems
        ├── HabitItem.jsx       # Single habit row with check, streak badge, delete
        └── WeekChart.jsx       # Recharts bar chart — last 7 days completion %
```

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI & component state |
| Vite 5 | Dev server & bundler |
| Recharts | Weekly progress bar chart |
| CSS Modules | Scoped component styles |
| localStorage | Client-side data persistence |

---

## How It Works

### State management

All habit state lives in the `useHabits` custom hook (`src/hooks/useHabits.js`). It manages:

- `habits` — array of habit objects `{ id, name, streak, color }`
- `history` — a map of `{ "YYYY-MM-DD": { habitId: true } }` recording daily completions
- Derived values: `todayDone`, `weekData`, `stats` — computed with `useMemo` on every render

State is automatically saved to `localStorage` under the key `habitflow_v1` on every update.

### Streak logic

When a habit is toggled **on**, its streak increments by 1. When toggled **off**, it decrements by 1 (minimum 0). For a production app you'd want to reset streaks at midnight if a habit wasn't checked — that's a natural next step.

### Weekly chart

`weekData` is built by looking back 7 days from today, checking `history` for each day, and computing `completedCount / totalHabits` as a percentage. Today's bar is highlighted with a purple-to-cyan gradient.

---

## Customization

### Change default habits

Edit the `DEFAULT_HABITS` array at the top of `src/hooks/useHabits.js`:

```js
const DEFAULT_HABITS = [
  { id: 1, name: 'Morning workout', streak: 0, color: 'purple' },
  { id: 2, name: 'Read 30 mins',    streak: 0, color: 'cyan'   },
]
```

Available colors: `purple`, `cyan`, `amber`, `red`

### Change the color theme

All design tokens are CSS variables in `src/index.css`. Key ones:

```css
--accent-purple: #8b78ff;
--accent-cyan:   #38bdf8;
--bg-deep:       #060918;
--grad-primary:  linear-gradient(135deg, #8b78ff, #38bdf8);
```

---

## Roadmap / Next Steps

- [ ] Midnight streak reset (auto-detect if a habit was missed yesterday)
- [ ] Habit categories / tags
- [ ] Monthly calendar heatmap view
- [ ] Notifications / reminders via Web Notifications API
- [ ] Export data as JSON
- [ ] Cloud sync (Supabase / Firebase)

---

## License

MIT — free to use, modify, and ship.
