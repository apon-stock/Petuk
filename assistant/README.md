# Petuk Assistant API

This FastAPI service provides the chat endpoint and an explicitly **demo-only**, in-memory meal queue. It does not authenticate users, process payments, persist orders, or contact a kitchen. Queue entries disappear when the service restarts.

## Run locally

From the repository root with Python 3.10 or newer:

```bash
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\\Scripts\\activate
pip install -r assistant/requirements.txt
```

Set `GEMINI_API_KEY` in your environment to enable Gemini responses. Without it, the API provides simple built-in replies. Never put the key in frontend code or expose it through a `VITE_` variable.

```bash
uvicorn assistant.main:app --reload --host 127.0.0.1 --port 8000
```

In another terminal, run the web app with `npm install && npm run dev`. The chat UI defaults to `http://localhost:8000`; set `VITE_CHAT_API_URL` to the API origin when it is hosted elsewhere. Set `ASSISTANT_CORS_ORIGINS` to a comma-separated list of exact frontend origins in deployment.

Endpoints: `GET /health`, `GET /api/menu`, `POST /api/chat`, and `POST /api/orders`. The order endpoint requires `confirmed: true` and only appends a demo entry to process memory. Add real authentication, database-backed inventory/order management, payment provider integration, and operational review before using this for real orders.
