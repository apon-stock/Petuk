"""Petuk's small Gemini-backed meal assistant API.

Orders are demo queue entries held in memory. This service does not process payments
or represent a live kitchen/order-management system.
"""

from __future__ import annotations

import asyncio
import os
import re
import threading
import uuid
from datetime import datetime, timezone
from typing import Literal

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

MENU = [
    {
        "id": "fried-rice-special",
        "day": "Monday Feature",
        "name": "Steaming Egg Fried Rice & Roasted Chicken Bowl",
        "aliases": ["fried rice", "chicken bowl", "egg fried rice"],
        "price": 140,
        "description": "Golden rice with farm eggs, peas, scallions, and tender chicken in mild home spices.",
        "cook": "Rahima Begum (KU Hub #04)",
    },
    {
        "id": "khichuri-dim",
        "day": "Tuesday",
        "name": "Bhuna Khichuri with Spiced Boiled Egg & Begun Bhaja",
        "aliases": ["khichuri", "khichuri dim", "bhuna khichuri"],
        "price": 130,
        "description": "Chinigura rice and roasted moong dal with spiced egg and fried eggplant.",
        "cook": "Salma Khatun (KU Hub #02)",
    },
    {
        "id": "shorshe-fish",
        "day": "Wednesday",
        "name": "Fresh River Rui in Mustard Gravy with Steamed Rice",
        "aliases": ["rui fish", "mustard fish", "shorshe", "fish bowl"],
        "price": 150,
        "description": "Local river Rui fish in mild mustard gravy, served with steamed rice.",
        "cook": "Anwara Begum (KU Hub #07)",
    },
    {
        "id": "morog-polao",
        "day": "Thursday",
        "name": "Old-Style Morog Polao with Caramelized Onion Beresta",
        "aliases": ["morog polao", "polao", "pulao"],
        "price": 160,
        "description": "Aromatic short-grain rice cooked in chicken broth with mild spices.",
        "cook": "Fatema Zaman (KU Hub #01)",
    },
]

FAQ_CONTEXT = """
Petuk connects students with home-style meals and campus hubs. The website describes
prepaid meal credits, scheduled campus batch delivery, meal pausing, cook and kitchen
information, and spice preferences. Current page examples show 1:30 PM arrival and
prices in Bangladeshi taka; these are illustrative website content, not live service
availability. The demo UI has no real authentication, payment processing, or live
fulfilment integration. Do not claim an order is placed until the user confirms the
explicit demo queue action; never claim payments, refunds, availability, or delivery
status are live or verified.
""".strip()

app = FastAPI(title="Petuk Meal Assistant API", version="1.0.0")
origins = [origin.strip() for origin in os.getenv(
    "ASSISTANT_CORS_ORIGINS",
    "http://localhost:3000,http://127.0.0.1:3000,http://localhost:5173,http://127.0.0.1:5173",
).split(",") if origin.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


class ChatTurn(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=2000)


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=2000)
    history: list[ChatTurn] = Field(default_factory=list, max_length=12)


class OrderRequest(BaseModel):
    item_id: str = Field(min_length=1, max_length=80)
    customer_name: str = Field(default="Guest", min_length=1, max_length=100)
    confirmed: bool


queue: list[dict] = []
queue_lock = threading.Lock()


def find_requested_meal(text: str) -> dict | None:
    normalized = re.sub(r"[^\w\s-]", " ", text.lower())
    for meal in MENU:
        terms = [meal["name"].lower(), *meal["aliases"]]
        if any(term in normalized for term in terms):
            return meal
    return None


def is_order_request(text: str) -> bool:
    return bool(re.search(r"\b(order|queue|book|schedule|buy|get me|i want|i'd like|add)\b", text.lower()))


def offline_reply(message: str) -> str:
    lowered = message.lower()
    if any(word in lowered for word in ("menu", "meal", "food", "price", "cost")):
        choices = "; ".join(f"{meal['name']} — ৳{meal['price']}" for meal in MENU)
        return f"Here are the menu examples currently shown in Petuk: {choices}. These are demo listings, not live availability."
    if any(word in lowered for word in ("queue", "order", "book", "schedule")):
        return "I can add a demo request to the queue. Choose a menu item and confirm the queue action; this does not charge you or notify a kitchen."
    if any(word in lowered for word in ("wallet", "pay", "payment", "refund", "credit")):
        return "The wallet and payment information on this site is a UI demo. No real payment, credit, or refund is processed."
    if any(word in lowered for word in ("delivery", "deliver", "time", "hub", "campus")):
        return "The site describes campus-hub batch delivery. Its displayed times and hubs are examples, not live tracking or a confirmed delivery estimate."
    return "Hi! I can answer questions about the Petuk demo, explain the sample menu, or add a meal to the demo queue after you confirm. What would you like to know?"


def generate_with_gemini(message: str, history: list[ChatTurn]) -> str | None:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return None
    try:
        from google import genai

        client = genai.Client(api_key=api_key)
        conversation = "\n".join(f"{turn.role}: {turn.content}" for turn in history[-10:])
        prompt = f"""You are Petuk's friendly food-service helper. Answer basic conversation and questions using only the verified context below. Be concise and warm. If the context does not contain an answer, say so and suggest contacting Petuk. Never invent live stock, prices beyond the supplied menu, order status, queue positions, delivery tracking, payments, refunds, or operational policies. Make clear when information is only a website demo. Do not claim to have placed an order; a separate explicit confirmation action is required.

Verified context:
{FAQ_CONTEXT}

Sample menu:
{MENU}

Recent conversation:
{conversation or '(new conversation)'}

User: {message}
Assistant:"""
        response = client.models.generate_content(
            model=os.getenv("GEMINI_MODEL", "gemini-2.5-flash"),
            contents=prompt,
        )
        text = getattr(response, "text", None)
        return text.strip() if text and text.strip() else None
    except Exception:
        # Avoid returning provider details or credentials to clients.
        return None


@app.get("/health")
def health() -> dict:
    return {"status": "ok", "service": "petuk-assistant"}


@app.get("/api/menu")
def get_menu() -> list[dict]:
    return [{key: value for key, value in item.items() if key != "aliases"} for item in MENU]


@app.post("/api/chat")
async def chat(request: ChatRequest) -> dict:
    message = request.message.strip()
    if not message:
        raise HTTPException(status_code=422, detail="Message cannot be blank.")

    meal = find_requested_meal(message)
    if meal and is_order_request(message):
        return {
            "reply": f"I found {meal['name']} for ৳{meal['price']}. Would you like to add this demo request to the queue? Nothing is placed or charged unless you choose Confirm queue request.",
            "suggested_order": {"item_id": meal["id"], "name": meal["name"], "price": meal["price"]},
        }

    if is_order_request(message) and not meal:
        return {
            "reply": "Which menu item would you like? I can queue a demo request for one of the meals listed on the menu. This will not place a real order or charge you.",
            "suggested_order": None,
        }

    reply = await asyncio.to_thread(generate_with_gemini, message, request.history)
    return {"reply": reply or offline_reply(message), "suggested_order": None}


@app.post("/api/orders")
def queue_order(request: OrderRequest) -> dict:
    if not request.confirmed:
        raise HTTPException(status_code=400, detail="Explicit confirmation is required.")
    meal = next((item for item in MENU if item["id"] == request.item_id), None)
    if meal is None:
        raise HTTPException(status_code=404, detail="That menu item was not found.")

    with queue_lock:
        order = {
            "order_id": f"DEMO-{uuid.uuid4().hex[:8].upper()}",
            "customer_name": request.customer_name.strip() or "Guest",
            "item_id": meal["id"],
            "item_name": meal["name"],
            "price": meal["price"],
            "status": "demo_queued",
            "created_at": datetime.now(timezone.utc).isoformat(),
        }
        queue.append(order)
        position = len(queue)

    return {
        "order_id": order["order_id"],
        "item_name": order["item_name"],
        "position": position,
        "status": "demo_queued",
        "message": "Demo queue entry created only. No payment was taken and no kitchen was notified.",
    }
