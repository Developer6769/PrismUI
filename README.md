# Prism UI

Prism is a React component and template library for exploring thoughtful UI, previewing responsive layouts, and copying code to use in your own projects.

## Features

- Browse components across seven categories, with searchable listings.
- Preview component variations in dark or light mode and at desktop, tablet, or mobile widths.
- Customize accent colors and corner radius, then copy component examples.
- Explore sixteen starter templates with distinct color themes and layouts, including mobile apps, nonprofits, real estate, and wellness studios.
- Switch between live template previews and copyable React/TypeScript examples.

## Getting started

### Requirements

- Node.js 18.18+, 20.9+, or 22+ (see `engines` in `package.json`)
- npm

### Install and run

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run dev:host` | Start the dev server on all network interfaces (for testing on other devices). |
| `npm run build` | Run the TypeScript build and create a production bundle. |
| `npm run preview` | Preview the production build locally. |
| `npm run preview:host` | Preview the production build on all network interfaces. |

## Tech stack

- React 19 and TypeScript
- Vite
- Tailwind CSS 4
- React Router
- Framer Motion
- Lucide icons

## Project structure

```text
src/
  components/   Shared UI and live previews
  data/         Component and template catalog
  pages/        Application routes
  utils/        Code snippets for copyable examples
  styles.css    Global styles and responsive layouts
```

## Using the examples

The code shown in component and template details is intended as a starting point for your own app. The examples use Tailwind CSS utility classes; install and configure Tailwind CSS 4 in your project to use them as-is. Adjust the content, colors, and layout to fit your product.
