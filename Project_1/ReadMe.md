# StudyFlow — Study Planner Web Application

> **DecodeLabs Full Stack Development Internship (Batch 2026)**  
> **Project 1:** The Responsive Layout (Interface Phase)

---

## 1. Project Context & Mandate

This project is the official submission for **Project 1** of the **DecodeLabs Full Stack Development Internship track (Batch 2026)**.

The primary objective is to build a responsive, user-friendly frontend interface from scratch before moving on to backend databases and server-side logic.

### Core Internship Constraints & Rules:
- **Zero External Frameworks / Libraries:** Hand-coded in standard HTML5, CSS3, and modern vanilla JavaScript without Bootstrap, Tailwind CSS, React, or jQuery.
- **Mobile-First Paradigm:** Built starting from single-column mobile viewports and progressively enhanced for larger screen sizes.
- **Semantic Integrity:** Uses proper HTML5 landmark tags instead of generic wrapper elements.
- **Universal Accessibility (WCAG):** Clean structure, contrast ratios, and keyboard-friendly focus elements.

---

## 2. File Structure

```text
Project_1/
├── index.html
├── style.css
└── script.js
```

---

## 3. About the Application

**StudyFlow** is an academic task management and study planning dashboard designed for students. It allows users to track assignments, organize coursework by subject, prioritize impending deadlines, and monitor real-time completion rates.

---

## 4. Key Features

- **Dashboard Statistics:**
  - Dynamic counters for Total Tasks, Completed Tasks, and Pending Tasks.
  - Live animated visual progress bar with calculated percentage.
- **Task Management System:**
  - Form to add tasks with Title, Subject dropdown, Priority selector, and Due Date picker.
  - Interactive checkboxes to toggle completion status (applies line-through styling and recalculates progress).
  - Quick task deletion with real-time UI removal.
  - Status filters to view **All**, **Pending**, or **Completed** tasks.
- **Academic Subjects Overview:**
  - Structured cards displaying current enrolled subjects (Computer Science, Mathematics, Database Systems, Web Development).
- **Persistent Data Storage:**
  - Complete state synchronization with browser `localStorage`, retaining tasks across browser reloads.
- **Adaptive Responsive Navigation:**
  - Responsive hamburger menu toggle on mobile devices that expands smoothly.
- **Professional Dark Theme UI:**
  - High-contrast slate and sky-blue design system optimized for long study sessions.

---

## 5. Technical Implementation Details

### HTML5 Architecture (`index.html`)
- Semantic structure using native landmarks: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>`.
- Fully labeled form controls (`<label for="...">`) for accessibility and screen reader support.

### CSS3 Styling & Layout System (`style.css`)
- **CSS Custom Properties (Variables):** Standardized dark palette (`#0F172A`, `#1E293B`, `#38BDF8`, `#94A3B8`, `#F87171`).
- **Typography:** Fluid scaling using CSS `clamp()` combining `Montserrat` (Headings) and `Roboto` (Body).
- **Layout Strategy:**
  - **CSS Grid:** Used for the macro dashboard structure, form/task split layouts, and subject grid.
  - **Flexbox:** Used for component-level alignment (navbar items, header controls, form inputs, task cards).
- **Responsive Breakpoints:**
  - **Mobile (<768px):** Single-column stacked flow with collapsable navigation drawer.
  - **Tablet (≥768px):** 2-column metrics grid and inline task filter bar.
  - **Desktop (≥1024px):** 4-column metrics overview and a dedicated 2-column workspace layout.

### Vanilla JavaScript Logic (`script.js`)
- **State Management:** In-memory `tasks` array synchronized on every CRUD operation with `localStorage`.
- **DOM Rendering:** Dynamic list generation with custom data-attributes and click handlers.
- **Reactive Metrics:** Recomputes completion percentages and UI stats on every state mutation.

---

## 6. How to Run the Project

1. Clone or download the repository to your local machine:
   ```bash
   git clone <repository-url>
   cd Project_1
   ```
2. Open `index.html` directly in any standard modern web browser (Google Chrome, Mozilla Firefox, Microsoft Edge, Safari).
3. No build tools, package managers (`npm`/`yarn`), or local web servers are required.