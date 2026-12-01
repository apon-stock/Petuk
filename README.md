# Petuk

**Petuk** is a food delivery service for students, built to connect campus communities with local cooks and daily home-style meals.

## Features

- Student sign-in and registration experience
- Student portal with meal selection and account details
- Daily menu and meal information
- Campus hub and waitlist sections
- “How it works,” testimonials, and FAQ sections
- Forgot-password flow
- Responsive interface built with React and Tailwind CSS

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Lucide React
- Motion
- Express

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
git clone https://github.com/apon-stock/petuk.git
cd petuk
npm install
```

### Development

```bash
npm run dev
```

The development server runs on `http://localhost:3000`.

### Production Build

```bash
npm run build
npm run preview
```

### Lint / Type Check

```bash
npm run lint
```

## Environment Variables

Copy `.env.example` when needed:

```bash
cp .env.example .env
```

Available variables:

- `GEMINI_API_KEY` — API key for Gemini AI features
- `APP_URL` — Public URL of the hosted application

## Project Structure

```text
.
├── public/          # Public static assets
├── src/
│   ├── assets/      # Images and local assets
│   ├── components/  # React UI components
│   ├── App.tsx      # Main application component
│   ├── index.css    # Global styles
│   ├── main.tsx     # React entry point
│   └── types.ts     # Shared TypeScript types
├── index.html
├── package.json
└── vite.config.ts
```

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run the TypeScript type checker |
| `npm run clean` | Remove generated build/server files |

## License

This repository is viewable for inspection only. Using, copying, modifying, distributing, or deploying the Materials requires prior written authorization and may require a paid license. See [LICENSE.md](LICENSE.md) for the full terms and how to apply.

> A license notice states legal terms; it cannot technically prevent copying. GitHub's own service terms and applicable law may also permit certain technical processing or uses.
