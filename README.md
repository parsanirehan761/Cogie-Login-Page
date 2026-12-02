# Cogie Login Page

A responsive React and Vite authentication UI featuring animated neon-wave artwork, login and signup forms, password visibility controls, and a forgot-password interface.

## Requirements

- Node.js 18 or newer
- npm

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Features

- Responsive login and signup pages with a shared visual layout.
- Animated SVG wave artwork with reduced-motion support.
- Email validation, required-field checks, and signup password confirmation.
- Show/hide password controls and a remember-me checkbox.
- Forgot-password demo interface.
- Demo sign-in feedback; no password is stored in local storage.
- Google sign-in button displays a notice because OAuth is not configured.

## Project structure

```text
src/
  components/   Reusable brand, artwork, input, and form components
  pages/        Login and signup pages
  styles/       Global, page, and responsive styles
  App.jsx       Page switching
  main.jsx      React entry point
```

Authentication is not connected to a backend. Configure an authentication provider before using this UI for real accounts.
