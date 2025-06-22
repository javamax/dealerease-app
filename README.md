# Dealer-Ease

## Overview

Modern dealership management platform with AI capabilities.

## Tech Stack

- React 19 + TypeScript
- Vite
- React Router
- JSON Server (mock API)

## Installation

```bash
git clone [https://github.com/niksurkov7/dealer-ease-app.git]
cd dealer-ease
npm install
```

## Starts Vite dev server (port 5173)

```bash
npm run dev
```

## Starts both Vite and JSON Server

```bash
npm run dev:all
```

## Creates production build

```bash
npm run build
```

## Locally preview production build

```bash
npm run preview
```

## folder structure

````markdown
```bash
src/
├── app/ # Entry points and root components
│ ├── main.tsx # App rendering (ReactDOM, Providers)
│ └── App.tsx # Root component (router, global providers)
│
├── server/ # Mock server (JSON-server)
│ └── db.json # Fake data for development
│
├── api/ # Everything API-related
│ ├── api-instance.ts # Axios instance (base URL, interceptors)
│ ├── query-client.ts # React Query config (QueryClient)
│ ├── hooks/ # Custom query hooks
│ │ ├── useUsers.ts # useQuery for users
│ │ └── usePosts.ts # useMutation for posts
│ └── types/ # API response types
│ ├── user.ts
│ └── post.ts
│
├── layouts/ # Common layouts (page templates)
│ ├── MainLayout.tsx # Main layout (header + footer)
│ └── AuthLayout.tsx # Auth layout
│
├── pages/ # Pages (routes) + their business logic
│ ├── Home/ # Home page
│ │ ├── Home.tsx # Page markup
│ │ ├── Home.module.css # Styles (CSS Modules)
│ │ └── components/ # Components used ONLY here
│ │ └── Banner.tsx
│ ├── Posts/
│ │ ├── Posts.tsx # Posts logic (queries, state)
│ │ ├── PostsList.tsx # UI list
│ │ └── PostCard.tsx # UI card
│ └── Profile/
│ ├── Profile.tsx
│ └── EditForm.tsx
│
├── components/ # Reusable UI components
│ ├── ui/ # Pure UI elements (buttons, inputs)
│ │ ├── Button.tsx
│ │ └── Input.tsx
│ └── shared/ # Complex components (modals, header)
│ ├── Header.tsx
│ └── Modal.tsx
│
├── stores/ # Global state (Zustand/Jotai)
│ └── authStore.ts
│
├── utils/ # Helper functions
│ ├── helpers.ts
│ └── constants.ts
│
└── assets/ # Static files
├── images/
└── styles/ # Global styles (variables.css)
```
````
