# ⚡ LifeFix AI — Personal Growth Assistant

> An Agentic AI-inspired self-improvement web app that turns personal goals into actionable daily plans.

---

## 📁 Folder Structure

```
LifeFix-AI/
├── index.html    ← Main HTML page (structure)
├── style.css     ← All visual styling (colours, layout, fonts)
├── script.js     ← App logic (goal matching, plan rendering, progress tracking)
└── README.md     ← This file
```

---

## ✨ Features

| Feature | Description |
|---|---|
| 🏠 Hero Home Page | Modern dark-themed landing section with gradient blobs |
| 📝 Goal Input | Text box + quick-pick chips for common goals |
| 🤖 Generate Plan | AI-style plan with daily tasks, motivational quotes, and progress tips |
| 📅 Daily Tasks | Personalised action items for your specific goal |
| 💬 Motivational Boosts | Curated quotes to keep you going |
| 📈 Progress Tips | Advice on measuring and celebrating your growth |
| ✅ Progress Tracker | Interactive checklist with a live progress bar and streak counter |
| 🎉 Confetti Celebration | Burst of confetti when all tasks are completed |
| 📱 Responsive Design | Works on desktop, tablet, and mobile |

---

## 🚀 How to Run Locally in VS Code

### Option A — Open directly in your browser (simplest)
1. Download or unzip the project folder.
2. Double-click `index.html` — it opens in your default browser. Done!

### Option B — Live Server in VS Code (recommended for development)
1. Open **VS Code**.
2. Go to **File → Open Folder** and select the `LifeFix-AI` folder.
3. Install the **Live Server** extension:
   - Press `Ctrl + Shift + X` (Windows/Linux) or `Cmd + Shift + X` (Mac)
   - Search for **"Live Server"** by Ritwick Dey
   - Click **Install**
4. Right-click `index.html` in the Explorer panel → **"Open with Live Server"**
5. Your browser opens at `http://127.0.0.1:5500` — changes auto-refresh!

> **No Node.js, no npm, no build tools required.** Pure HTML/CSS/JS.

---

## 🎯 Supported Goals

The app recognises keywords for these categories and returns a tailored plan:

| Chip | Keywords detected |
|---|---|
| 🏋️ Fitness | fitness, exercise, gym, workout, run, weight, muscle, active |
| 📚 Reading | read, book, books, library, literature, novel, knowledge |
| 💡 New Skill | skill, learn, course, code, programming, design, music |
| 🧘 Mindfulness | stress, anxiety, meditate, calm, breathe, yoga, mental |
| 🥗 Nutrition | eat, diet, food, healthy, meal, cook, weight loss |

Any unrecognised goal falls back to a **general improvement plan**.

---

## 🛠 Tech Stack

- **HTML5** — semantic structure
- **CSS3** — custom properties, grid, flexbox, keyframe animations
- **Vanilla JavaScript (ES6+)** — no frameworks, no dependencies
- **Google Fonts** — Syne (display) + DM Sans (body)

---

## 💡 How It Works (for beginners)

1. User types a goal (e.g. *"I want to improve my fitness"*).
2. `generatePlan()` in `script.js` reads the input.
3. `matchGoal()` scans the text for keywords and picks the best plan from `goalDatabase`.
4. A 1.8-second timeout simulates "AI thinking" while a loader spins.
5. `renderPlan()` fills the three cards (Tasks / Motivation / Tips) with the matched content.
6. `renderChecklist()` creates interactive checkboxes in the Progress Tracker.
7. Each checkbox click calls `updateProgressStats()` which updates the bar and streak counter.
8. When all tasks are ticked, `showConfetti()` fires a fun celebration animation.

---

## 📸 Screenshots

> Run the app in your browser to see the full UI.  
> Key screens: **Hero → Goal Input → AI Plan Cards → Progress Tracker**

---

## 👩‍💻 Built By

Created as an **internship prototype submission** — 2025.  
Stack: plain HTML · CSS · JavaScript (zero dependencies).
