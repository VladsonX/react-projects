# Project & Task Manager

[![Live Demo](https://img.shields.io/badge/Live_Demo-View_Project-success?style=for-the-badge)](#) <!-- TODO: replace # with your deployed Vercel/Netlify link -->
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](#)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](#)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](#)

A project and task management app for organizing multiple projects, each with its own task list. Built with React and Tailwind CSS, with a focus on predictable state management and a clean, accessible confirmation-modal flow for destructive actions.

## Live Preview

<!-- TODO: add a screenshot or short GIF here once deployed, e.g.: -->
<!-- ![Demo](./demo/preview.gif) -->

[View the live application here](#) <!-- TODO: replace with your deployed link -->

## Key Features

- **Project management:** create projects with a title, description, and due date; switch between them from a sidebar.
- **Task management:** add and remove tasks within each project.
- **Confirmation modal:** deleting a task or an entire project routes through a single, reusable confirmation dialog (built on the native `<dialog>` element, rendered via a React portal) rather than deleting immediately.
- **Empty state:** a placeholder view guides the user to create their first project when none is selected.
- **Responsive, accessible UI:** built with Tailwind CSS, including hover/focus states and `focus-visible` outlines for keyboard navigation.

## Tech Stack

- **Library:** React 19 (function components, hooks)
- **Build tool:** Vite
- **Styling:** Tailwind CSS
- **Icons:** lucide-react
- **IDs:** `uuid` for stable, collision-free project and task identifiers
- **Language:** Modern JavaScript (ES6+)

## Architecture & Notable Implementation Details

- **Single source of truth:** project and task data lives in one place (`App`) and is passed down; no component keeps its own duplicate copy of data that's also owned by a parent. This avoids state falling out of sync between the sidebar, the main view, and the modal.
- **Immutable updates:** all project/task updates go through `map`/`filter`/spread, never direct mutation — important for predictable behavior under React's Strict Mode, which intentionally double-invokes state updater functions in development to surface exactly this kind of bug.
- **Composition over prop drilling:** layout components (e.g. the main content area) receive fully-built content as props from the top level, rather than knowing about and re-forwarding callbacks they don't use themselves.
- **One modal, two delete flows:** task deletion and project deletion share a single `<Modal>` component and confirmation step, parameterized by what's being deleted, instead of duplicating the dialog markup and logic.

## Getting Started

```bash
git clone https://github.com/VladsonX/react-projects.git
cd react-projects
npm install
npm run dev
```

## Roadmap

- [ ] Persist projects/tasks to `localStorage` (or a small backend)
- [ ] Unit tests for state-update logic (Jest)
- [ ] Sync modal close state on native `Escape` dismissal
