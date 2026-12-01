# Petuk

**Petuk** is a food delivery service for students, built to connect campus communities with local cooks and daily home-style meals.

## Features

- Student sign-in and registration experience
- Student portal with meal selection and account details
- Daily menu and meal information
- Campus hub and waitlist sections
- “How it works,” testimonials, and FAQ sections
- Floating AI-powered chat helper for menu Q&A and basic conversations
- Confirm-before-queue demo meal requests
- Responsive interface built with React and Tailwind CSS

## Tech Stack

- React 19 and TypeScript
- Vite
- Tailwind CSS 4
- FastAPI Python assistant API
- Gemini API for optional assistant responses

## Getting Started

### Web app

Prerequisites: Node.js and npm.

```bash
npm install
npm run dev
```

The Vite development server runs on `http://localhost:3000`.

### Python assistant API

Prerequisites: Python 3.10 or newer.

```bash
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\\Scripts\\activate
pip install -r assistant/requirements.txt
uvicorn assistant.main:app --reload --host 127.0.0.1 --port 8000
```

The chat widget connects to `http://localhost:8000` by default. Set `VITE_CHAT_API_URL` to the API origin if it is hosted elsewhere, and set `ASSISTANT_CORS_ORIGINS` to the exact frontend origin(s).

Set `GEMINI_API_KEY` in the Python API environment to enable Gemini responses. Without a key, the API uses built-in fallback replies. Keep provider keys server-side; never expose them in browser code or a `VITE_` variable.

## Assistant behavior and limitations

The assistant answers basic questions, explains the sample menu, and can add a meal to a demo queue only after the user presses **Confirm queue request**. This queue is in memory and resets when the API restarts. The app currently has simulated sign-in and wallet UI: the assistant does not process payments, create production orders, notify cooks, check live inventory, or track deliveries. Add real authentication, persistent storage, live menu/inventory, payment integration, and operational safeguards before enabling real orders.

For API setup and endpoint details, see [assistant/README.md](assistant/README.md).

## Available web scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run the TypeScript type checker |

## Project Structure

```text
.
├── assistant/        # Python FastAPI assistant and setup notes
├── public/           # Public static assets
├── src/
│   ├── components/   # React UI components, including AssistantChat
│   ├── App.tsx       # Main application component
│   └── types.ts      # Shared TypeScript types
├── index.html
└── package.json
```

## License

This repository is viewable for inspection only. Using, copying, modifying, distributing, or deploying the Materials requires prior written authorization and may require a paid license. See [LICENSE.md](LICENSE.md) for the full terms.
