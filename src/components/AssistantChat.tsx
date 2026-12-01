import React, { useEffect, useRef, useState } from 'react';
import { Bot, LoaderCircle, MessageCircle, Send, Utensils, X } from 'lucide-react';

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
  suggestedOrder?: { item_id: string; name: string; price: number } | null;
};

const API_BASE = (import.meta.env.VITE_CHAT_API_URL || 'http://localhost:8000').replace(/\/$/, '');

export const AssistantChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: 'Hi! I’m Petuk’s food helper. Ask about the menu, how the demo works, or request a meal for the demo queue.' },
  ]);
  const [draft, setDraft] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [pendingOrder, setPendingOrder] = useState<string | null>(null);
  const [notice, setNotice] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isOpen, notice]);

  const sendMessage = async (text = draft) => {
    const message = text.trim();
    if (!message || isSending) return;
    const priorMessages = messages;
    setDraft('');
    setNotice('');
    setMessages((current) => [...current, { role: 'user', content: message }]);
    setIsSending(true);
    try {
      const response = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          history: priorMessages.slice(-10).map(({ role, content }) => ({ role, content })),
        }),
      });
      if (!response.ok) throw new Error('Assistant request failed');
      const data = await response.json();
      setMessages((current) => [...current, {
        role: 'assistant',
        content: data.reply || 'Sorry, I could not form a reply. Please try again.',
        suggestedOrder: data.suggested_order || null,
      }]);
    } catch {
      setMessages((current) => [...current, {
        role: 'assistant',
        content: 'I can’t reach the assistant service right now. Please try again in a moment.',
      }]);
    } finally {
      setIsSending(false);
    }
  };

  const confirmQueue = async (itemId: string) => {
    if (pendingOrder) return;
    setPendingOrder(itemId);
    setNotice('');
    try {
      const response = await fetch(`${API_BASE}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ item_id: itemId, customer_name: 'Guest', confirmed: true }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || 'Could not add the demo request.');
      setNotice(`${data.message} Demo ticket ${data.order_id}; queue position ${data.position}.`);
      setMessages((current) => current.map((item) => item.suggestedOrder?.item_id === itemId
        ? { ...item, suggestedOrder: null }
        : item));
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Could not add the demo request.');
    } finally {
      setPendingOrder(null);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-900 text-white shadow-xl transition hover:bg-emerald-950 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
        aria-label={isOpen ? 'Close Petuk assistant' : 'Open Petuk assistant'}
        aria-expanded={isOpen}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {isOpen && (
        <section
          className="fixed bottom-24 right-4 z-40 flex h-[min(640px,calc(100vh-8rem))] w-[min(400px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-2xl"
          aria-label="Petuk food assistant"
        >
          <header className="flex items-center justify-between bg-emerald-950 px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10"><Bot className="h-5 w-5" /></span>
              <div><h2 className="text-sm font-bold">Petuk Assistant</h2><p className="text-[11px] text-emerald-100">Menu help · Q&amp;A · demo queue</p></div>
            </div>
            <button type="button" className="rounded-lg p-2 hover:bg-white/10" onClick={() => setIsOpen(false)} aria-label="Close chat"><X className="h-4 w-4" /></button>
          </header>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-[#fcfbf7] p-4" aria-live="polite">
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-amber-950">
              Demo assistant: queue requests are not real orders. No payment is taken and no kitchen is notified.
            </div>
            {messages.map((message, index) => (
              <div key={`${index}-${message.role}`} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${message.role === 'user' ? 'bg-emerald-900 text-white' : 'border border-stone-200 bg-white text-stone-800'}`}>
                  <p className="whitespace-pre-wrap">{message.content}</p>
                  {message.suggestedOrder && (
                    <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-emerald-950">
                      <div className="flex items-start gap-2"><Utensils className="mt-0.5 h-4 w-4 shrink-0" /><div><p className="text-xs font-bold">{message.suggestedOrder.name}</p><p className="mt-1 text-xs">৳{message.suggestedOrder.price}</p></div></div>
                      <button
                        type="button"
                        onClick={() => confirmQueue(message.suggestedOrder!.item_id)}
                        disabled={pendingOrder !== null}
                        className="mt-3 w-full rounded-lg bg-emerald-900 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-950 disabled:opacity-60"
                      >
                        {pendingOrder === message.suggestedOrder.item_id ? 'Adding demo request…' : 'Confirm queue request'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isSending && <div className="flex items-center gap-2 text-xs text-stone-500"><LoaderCircle className="h-4 w-4 animate-spin" />Thinking…</div>}
            {notice && <p className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs leading-relaxed text-emerald-950" role="status">{notice}</p>}
          </div>

          <form
            className="flex items-center gap-2 border-t border-stone-200 bg-white p-3"
            onSubmit={(event) => { event.preventDefault(); void sendMessage(); }}
          >
            <label htmlFor="petuk-assistant-message" className="sr-only">Message the Petuk assistant</label>
            <input
              id="petuk-assistant-message"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={2000}
              placeholder="Ask about meals or ordering…"
              className="min-w-0 flex-1 rounded-xl border border-stone-200 px-3 py-2.5 text-sm outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
              disabled={isSending}
            />
            <button type="submit" disabled={isSending || !draft.trim()} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-900 text-white hover:bg-emerald-950 disabled:opacity-50" aria-label="Send message"><Send className="h-4 w-4" /></button>
          </form>
        </section>
      )}
    </>
  );
};
