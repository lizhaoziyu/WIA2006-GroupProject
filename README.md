# FixBoard FCSIT

Interactive web prototype for **WIA2006 Systems Analysis, Modelling & Design** (Universiti Malaya — FCSIT).

## Features
- **QR Room Pre-fill**: Supports `?room=B302` (or any room) in the URL, plus a built-in **Simulate QR Scan** tool for live presentations.
- **9-Icon Problem Categories**: Light, Air-Con, Fan, Projector, Socket, Door Lock, Table & Chair, Curtain, and Other / Idea.
- **Duplicate Prevention**: Automatically surfaces existing open tickets (e.g., `#1042`) for the same room and category so students can tap **Me Too** instead of creating duplicates.
- **Three Routing Rules**:
  - **Rule 1 (Fair Priority)**: Ranks public issues by severity, people waiting, and days waited.
  - **Rule 2 (Emergency Fast-Track)**: Dangerous hazards bypass the voting queue and are pinned in red.
  - **Rule 3 (Private Path)**: Single-person issues open a private job with a deadline, hidden from the public board.
- **Weekly Top 5 Notice Board & Solved Archive**: Displays the top 5 active public issues plus resolved tickets with one-line resolution notes.
- **Role Switcher**: Switch between **Student**, **Admin**, and **Technician** views to demonstrate the full end-to-end workflow.
- **Monthly Statistics**: Live breakdown by category, solved count, and average wait time.
- **Zero Backend Required**: Pure static HTML/CSS/JS with `localStorage` persistence, ready for GitHub Pages.

## Design System
Built following [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) (Apple Human Interface Guidelines for web):
- Responsive adaptation: iOS-style floating Liquid Glass tab bar below `900px`; macOS-style sidebar + sticky toolbar at `900px+`.
- Automatic Light & Dark mode via `prefers-color-scheme`.
- WCAG >= 4.5:1 contrast across text pairs and >= 44x44px hit targets.
