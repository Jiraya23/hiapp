# hiapp — Admin Dashboard UI

A React-based admin dashboard prototype built with Vite and Tailwind CSS. The interface brings together a navigation bar, overview metrics, and quick-action entry points in a compact workspace.

> **Project status:** UI prototype. Some navigation items and quick actions are presentation elements only; authentication, persistence, and complete workflows are not implemented in the inspected code.

## Overview

The current dashboard includes:

- **Application navigation** for Dashboard, Messages, Friends, Documents, Announcements, Evaluations, and Users.
- **Overview metric cards** for conversations, friends, invitations, and sent messages.
- **Quick-action panel** with entry points for creating a document, publishing an announcement, and adding a colleague.
- **Search field** and visual controls for theme, sound, and notifications.
- **Loading placeholders** while dashboard metrics are retrieved.

## Tech stack

| Area | Technologies |
| --- | --- |
| UI | React 19, JSX |
| Build tooling | Vite 7 |
| Styling | Tailwind CSS 4 |
| Components | Radix UI primitives, custom shadcn/ui-style components |
| Icons | Lucide React |
| HTTP client | Axios |
| Code quality | ESLint 9 |

## Project structure

```text
hiapp/
├── pages/
│   └── Dashboard.jsx
├── src/
│   ├── components/
│   │   └── ui/              # Reusable interface primitives
│   ├── composants/
│   │   ├── dashboard/       # Dashboard banner, metrics and quick actions
│   │   └── layout/          # Application navigation
│   ├── lib/                 # Shared utilities
│   ├── services/            # HTTP client configuration
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Getting started

### Requirements

- Node.js (LTS recommended)
- npm

### Installation

```bash
git clone https://github.com/Jiraya23/hiapp.git
cd hiapp
npm install
```

### Run locally

```bash
npm run dev
```

Vite will print the local development URL in the terminal.

### Production build

```bash
npm run build
npm run preview
```

### Lint

```bash
npm run lint
```

## Data integration

The dashboard currently requests data from four API resources through the Axios service:

- `/comments` — used to populate the conversation metric
- `/users` — used to populate the friends metric
- `/todos` — used to populate the invitations metric
- `/posts` — used to populate the sent-messages metric

These resource-to-metric mappings are prototype data mappings, not a validated business data model. Configure the API base URL in the service layer before connecting a real backend. Production use should also include explicit error handling and meaningful empty/error states.

## Current scope and next steps

The repository currently demonstrates component composition, dashboard layout, responsive styling foundations, icon integration, and asynchronous data loading with skeleton placeholders.

Potential next development steps:

1. Connect navigation and quick actions to real routes and workflows.
2. Define domain-specific API endpoints and data contracts.
3. Add authentication, authorization, and user-specific dashboard data.
4. Handle request failures, empty responses, and loading states consistently.
5. Add automated tests and document the deployment environment.

## Author

**Jiraya23** — [GitHub profile](https://github.com/Jiraya23)

---

This README describes the implementation visible in the repository and distinguishes the existing prototype from features that would require further development.
